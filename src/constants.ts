import type { Node } from '@vscode/tree-sitter-wasm'
import type { ConstantUse } from './model.ts'

function firstArgument(call: Node) {
  return call.childForFieldName('arguments')?.namedChildren.find(c => c && c.type !== 'comment')
}

function authorization(node: Node | null) {
  if (node?.type === 'member_expression') return node.childForFieldName('property')?.text === 'authorization'
  if (node?.type !== 'call_expression') return false
  const method = node.childForFieldName('function')?.childForFieldName('property')?.text
  return (method === 'get' || method === 'header') && /^['"]authorization['"]$/i.test(firstArgument(node)?.text ?? '')
}

// Keep the evidence local to the binding. In particular a function parameter
// can hide an import, and a different function can use the same header name.
function scopes(root: Node) {
  type Binding = 'header' | 'local'
  const declarations = new Map<number, Map<string, Binding>>()
  function declare(scope: Node | null, name: Node | null, header = false) {
    if (!scope || !name) return
    const locals = declarations.get(scope.id) ?? new Map<string, Binding>()
    if (name.type === 'identifier') locals.set(name.text, header ? 'header' : 'local')
    else if (name.type === 'object_pattern' || name.type === 'array_pattern') {
      for (const id of name.descendantsOfType(['identifier', 'shorthand_property_identifier_pattern'])) {
        if (id) locals.set(id.text, 'local')
      }
    }
    declarations.set(scope.id, locals)
  }
  for (const node of root.descendantsOfType([
    'variable_declarator', 'formal_parameters', 'arrow_function', 'catch_clause', 'call_expression',
  ])) {
    if (!node) continue
    if (node.type === 'variable_declarator') {
      declare(node.parent?.parent ?? null, node.childForFieldName('name'), authorization(node.childForFieldName('value')))
    } else if (node.type === 'formal_parameters') {
      for (const param of node.namedChildren) {
        if (param) declare(node.parent, param.childForFieldName('pattern') ?? param)
      }
    } else if (node.type === 'call_expression') {
      const fn = node.childForFieldName('function')
      if (fn?.childForFieldName('property')?.text !== 'startsWith' ||
          !/^['"]Bearer ['"]$/i.test(firstArgument(node)?.text ?? '')) continue
      let scope = node.parent
      while (scope && !['statement_block', 'program', 'arrow_function'].includes(scope.type)) scope = scope.parent
      declare(scope, fn.childForFieldName('object'), true)
    } else {
      declare(node, node.childForFieldName('parameter'))
    }
  }
  return (node: Node) => {
    const name = node.text
    for (let scope = node.parent; scope; scope = scope.parent) {
      const value = declarations.get(scope.id)?.get(name)
      if (value !== undefined) return value
    }
  }
}

function expiration(value: Node) {
  // Follow arithmetic on the imported duration, never unrelated arguments
  // of a nested call such as setTimeout(hide, duration).
  let clock = false
  let parent = value.parent
  while (parent?.type === 'binary_expression' || parent?.type === 'parenthesized_expression') {
    if (parent.type === 'binary_expression') {
      const op = parent.childForFieldName('operator')?.text
      if (!op || !['+', '-', '*', '/'].includes(op)) return false
      const left = parent.childForFieldName('left')
      const other = left?.id === value.id ? parent.childForFieldName('right') : left
      if (op === '+' && other?.type === 'call_expression' &&
          other.childForFieldName('function')?.text === 'Date.now') clock = true
    }
    value = parent
    parent = value.parent
  }
  if (parent?.type !== 'pair' || parent.childForFieldName('value')?.id !== value.id) return false
  const key = parent.childForFieldName('key')?.text.replace(/^['"]|['"]$/g, '')
  if (key === 'exp' && clock) return true
  if (key !== 'exp' && key !== 'expiresIn') return false
  const args = parent.parent?.parent
  if (args?.type !== 'arguments') return false
  const call = args.parent
  return call?.type === 'call_expression' &&
    /^(?:(?:jwt|jsonwebtoken|jwtService)\.sign|sign(?:SessionToken|Token|Jwt))$/i.test(call.childForFieldName('function')?.text ?? '')
}

export function constantUses(root: Node, bindings: Map<string, string>, use: (path: string, kind: ConstantUse) => void) {
  const local = scopes(root)
  for (const id of root.descendantsOfType('identifier')) {
    if (!id) continue
    const target = bindings.get(id.text)
    if (!target || local(id) !== undefined) continue
    if (expiration(id)) {
      use(target, 'token-lifetime')
      continue
    }
    const call = id.parent?.parent
    if (id.parent?.type !== 'arguments' || call?.type !== 'call_expression' || firstArgument(call)?.id !== id.id) continue
    const fn = call.childForFieldName('function')
    const method = fn?.childForFieldName('property')?.text
    if (method !== 'slice' && method !== 'substring') continue
    const receiver = fn?.childForFieldName('object')
    if (receiver && (authorization(receiver) || (receiver.type === 'identifier' && local(receiver) === 'header'))) {
      use(target, 'bearer-parsing')
    }
  }
}
