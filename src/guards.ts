import type { Node } from '@vscode/tree-sitter-wasm'

const functions = new Set(['function_declaration', 'function_expression', 'arrow_function',
  'method_definition', 'generator_function', 'generator_function_declaration'])
const branches = new Set(['if_statement', 'ternary_expression', 'switch_statement', 'switch_case',
  'for_statement', 'while_statement', 'do_statement'])

// Keep this.method() local to its class, even when two classes use the same helper name.
function methodKey(node: Node, name: string) {
  for (let body = node.parent; body; body = body.parent) {
    if (body.type === 'class_body') return 'this:' + body.id + ':' + name
  }
}

function functionKey(node: Node) {
  const parent = node.parent
  const binding = parent?.type === 'variable_declarator' || parent?.type === 'public_field_definition' ||
    parent?.type === 'field_definition' ? parent : node
  const name = binding.childForFieldName('name') ?? binding.childForFieldName('property')
  if (!name) return
  return name.type === 'identifier' ? name.text : methodKey(binding, name.text)
}

function localCallers(root: Node) {
  const callers = new Map<string, Node[]>()
  for (const call of root.descendantsOfType('call_expression')) {
    const fn = call?.childForFieldName('function')
    if (!call || !fn) continue
    let key: string | undefined
    if (fn.type === 'identifier') key = fn.text
    else if (fn.childForFieldName('object')?.type === 'this') {
      const property = fn.childForFieldName('property')
      if (property) key = methodKey(fn, property.text)
    }
    if (!key) continue
    if (!callers.has(key)) callers.set(key, [])
    callers.get(key)!.push(call)
  }
  return callers
}

function exits(node: Node | null): boolean {
  if (node?.type === 'statement_block') {
    node = node.namedChildren.filter(child => child?.type !== 'comment').at(-1) ?? null
  }
  return node?.type === 'return_statement' || node?.type === 'throw_statement'
}

// Walk from the sensitive operations back to their guards. Stop at function
// boundaries and resume at local invocations, including forward references.
export function guardSignature(root: Node, calls: Node[], erased: Set<string>, limit: number) {
  if (!calls.length) return ''
  const callers = localCallers(root)
  const seen = new Set<number>()
  const preceding = new Set<number>()
  const parts: (number | string)[] = []

  function tokens(node: Node) {
    if (parts.length > limit || erased.has(node.type)) return
    parts.push(node.typeId)
    if (!node.childCount) parts.push(node.text)
    else for (const child of node.children) if (child) tokens(child)
    parts.push(-1)
  }

  function visit(node: Node, parent: Node) {
    const type = parent.type
    if (functions.has(type)) {
      const key = functionKey(parent)
      if (key) {
        for (const call of callers.get(key) ?? []) calls.push(call)
        callers.delete(key)
      }
      return false
    }
    if (type === 'statement_block' || type === 'program') {
      // A preceding "if (...) return" also controls the rest of the block.
      for (let prev = node.previousNamedSibling; prev && !preceding.has(prev.id); prev = prev.previousNamedSibling) {
        preceding.add(prev.id)
        if (prev.type === 'if_statement' && !prev.childForFieldName('alternative') &&
            exits(prev.childForFieldName('consequence'))) {
          parts.push('exit')
          tokens(prev.childForFieldName('condition')!)
        }
      }
    } else if (type === 'binary_expression') {
      const op = parent.childForFieldName('operator')?.text
      if ((op === '&&' || op === '||' || op === '??') && node.id === parent.childForFieldName('right')?.id) {
        parts.push(op)
        tokens(parent.childForFieldName('left')!)
      }
    } else if (branches.has(type)) {
      const condition = parent.childForFieldName(type.startsWith('switch_') ? 'value' : 'condition')
      if (condition) {
        parts.push(type, node.id === condition.id ? 'test' :
          node.id === parent.childForFieldName('alternative')?.id ? 'else' : 'then')
        tokens(condition)
      }
    }
    return true
  }

  // The queue grows as we discover callers. Each shared ancestor is visited once.
  const direct = calls.length
  for (const [index, call] of calls.entries()) {
    if (index < direct) parts.push('operation', index)
    let node = call
    while (!seen.has(node.id)) {
      seen.add(node.id)
      const parent = node.parent
      if (!parent || !visit(node, parent)) break
      node = parent
    }
    if (parts.length > limit) return
  }
  return JSON.stringify(parts)
}
