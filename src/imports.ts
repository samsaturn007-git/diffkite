import type { Node, Parser } from '@vscode/tree-sitter-wasm'
import type { ConstantUse, Usage } from './model.ts'
import { constantUses } from './constants.ts'

const priority: Usage[] = ['type', 're-export', 'import', 'read', 'call', 'write']
const reader = /^(?:get|read|select|peek|is|has|find|list)(?=[A-Z_]|$)/
const writer = /^(?:set|save|write|update|delete|remove|clear|reset|dispatch|mutate|insert|add|push|append|toggle|login|logout|logIn|logOut|signIn|signOut|register)(?=[A-Z_]|$)/

function strongest(a: Usage, b: Usage): Usage {
  return priority.indexOf(a) >= priority.indexOf(b) ? a : b
}

// One importer can use the same target via several specifiers or repeated statements.
export function record(map: Map<string, Usage>, name: string, kind: Usage) {
  map.set(name, strongest(map.get(name) ?? 'type', kind))
}

function operation(name: string): Usage {
  if (writer.test(name)) return 'write'
  if (reader.test(name)) return 'read'
  return 'call'
}

function memberUsage(member: Node): Usage {
  let parent = member.parent
  while (parent?.type === 'member_expression' && parent.childForFieldName('object')?.id === member.id) {
    member = parent
    parent = member.parent
  }
  if (parent?.type === 'new_expression') return 'call'
  if (parent?.childForFieldName('function')?.id === member.id) {
    return operation(member.childForFieldName('property')?.text ?? '')
  }
  if (parent?.type === 'update_expression' ||
      (parent?.type === 'unary_expression' && parent.firstChild?.type === 'delete') ||
      (parent?.type.endsWith('assignment_expression') && parent.childForFieldName('left')?.id === member.id)) {
    return 'write'
  }
  return 'read'
}

type References = { calls: Map<string, Node[]>; members: Map<string, Usage> }

// Follow one local binding from a hook result. An extracted action counts as a
// mutation when invoked, including "const { login: signIn } = useAuth()".
function hookUsage(call: Node, refs: References): Usage {
  const parent = call.parent
  if (parent?.type === 'member_expression') return memberUsage(parent)
  if (parent?.type !== 'variable_declarator') return 'call'
  const binding = parent.childForFieldName('name')
  if (binding?.type === 'identifier') return refs.members.get(binding.text) ?? 'call'
  if (binding?.type !== 'object_pattern') return 'call'
  let result: Usage = 'read'
  for (const prop of binding.namedChildren) {
    if (!prop) continue
    const local = prop.childForFieldName('value') ?? prop
    if (!refs.calls.has(local.text)) continue
    result = strongest(result, operation(prop.childForFieldName('key')?.text ?? local.text))
  }
  return result
}

function usage(node: Node, refs: References, onBinding?: (name: string, local: string) => void): Usage {
  if (node.children.some(child => child?.type === 'type')) return 'type'
  const names = node.descendantsOfType(['import_specifier', 'export_specifier'])
  const clause = node.namedChildren.find(child => child?.type === 'import_clause')
  const defaultName = clause?.namedChildren.find(child => child?.type === 'identifier')
  const runtime = names.filter(spec => spec?.firstChild?.type !== 'type')
  if (names.length && !runtime.length && !defaultName) return 'type'
  if (node.type === 'export_statement') return 're-export'

  let result: Usage = 'import'
  for (const spec of [...runtime, defaultName, clause?.descendantsOfType('namespace_import')[0]?.lastNamedChild]) {
    if (!spec) continue
    const name = (spec.childForFieldName('name') ?? spec).text
    const local = spec.childForFieldName('alias')?.text ?? name
    if (spec.type === 'import_specifier') onBinding?.(name, local)
    result = strongest(result, refs.members.get(local) ?? 'import')
    for (const call of refs.calls.get(local) ?? []) {
      const kind = /^use[A-Z]/.test(name) ? hookUsage(call, refs) : operation(name)
      result = strongest(result, kind)
    }
  }
  return result
}

type Constants = {
  lookup: (source: string) => { path: string; names: Set<string> } | undefined
  use: (target: string, kind: ConstantUse) => void
}

export function imports(parser: Parser, text: string, constants?: Constants,
  onNamed?: (source: string, name: string, line: number) => void) {
  const tree = parser.parse(text)
  if (!tree) {
    parser.reset()
    return
  }
  try {
    const result = new Map<string, Usage>()
    const bindings = new Map<string, string>()
    const refs: References = { calls: new Map(), members: new Map() }
    const nodes = tree.rootNode.descendantsOfType([
      'import_statement', 'import_require_clause', 'export_statement', 'call_expression', 'new_expression',
      'member_expression',
    ])
    for (const node of nodes) {
      if (!node) continue
      if (node.type === 'member_expression') {
        const object = node.childForFieldName('object')
        if (object?.type === 'identifier') record(refs.members, object.text, memberUsage(node))
        continue
      }
      if (node.type !== 'call_expression' && node.type !== 'new_expression') continue
      const fn = node.childForFieldName('function') ?? node.childForFieldName('constructor')
      if (fn?.type === 'identifier') {
        const calls = refs.calls.get(fn.text) ?? []
        calls.push(node)
        refs.calls.set(fn.text, calls)
      }
      if (fn?.type !== 'import' && !(fn?.type === 'identifier' && fn.text === 'require')) continue
      const source = node.childForFieldName('arguments')?.firstNamedChild
      if (source?.type !== 'string') continue
      const path = source.text.slice(1, -1)
      record(result, path, 'import')
    }
    for (const node of nodes) {
      if (!node || !['import_statement', 'export_statement', 'import_require_clause'].includes(node.type)) continue
      const source = node.childForFieldName('source')
      if (source?.type !== 'string') continue
      const path = source.text.slice(1, -1)
      const changed = constants?.lookup(path)
      record(result, path, usage(node, refs, (name, local) => {
        if (changed?.names.has(name)) bindings.set(local, changed.path)
        if (!tree.rootNode.hasError) onNamed?.(path, name, node.startPosition.row + 1)
      }))
    }
    if (constants && bindings.size && !tree.rootNode.hasError) constantUses(tree.rootNode, bindings, constants.use)
    return result
  } finally {
    tree.delete()
  }
}
