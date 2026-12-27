import type { Node, Parser } from '@vscode/tree-sitter-wasm'
import type { Change, Edit } from './model.ts'
import { guardSignature } from './guards.ts'
import { changedRegistrations, interceptors } from './interceptors.ts'

const tokenLimit = 200_000
const executable = new Set([
  'if_statement', 'switch_statement', 'return_statement', 'throw_statement',
  'call_expression', 'new_expression', 'assignment_expression', 'augmented_assignment_expression',
  'update_expression', 'binary_expression', 'unary_expression', 'ternary_expression',
  'for_statement', 'for_in_statement', 'while_statement', 'await_expression',
])
const erased = new Set(['comment', 'type_annotation', 'type_arguments', 'type_parameters',
  'interface_declaration', 'type_alias_declaration'])
const securityCall = /^(?:sanitize(?:Html|Url)?|escapeHtml|createTrustedHtml)$/i
const accessCheck = /^(?:authenticate(?:Token)?|authorize|hasPermission|checkPermission|requireAuth|checkAccess|canAccess|isAuthorized|isAuthenticated|isAllowed)$/i
const tokenOperation = /^(?:(?:verify|sign|validate)(?:(?:Session|Access|Refresh|Auth|Id)?Token|Jwt|Session)|create(?:Session|Access|Refresh|Auth|Id)Token|jwtVerify|verifySignature)$/i
const stateApi = /^(?:createContext|useState|useReducer)$/
const authBinding = /^(?:set)?(?:auth|authState|isAuthenticated|authContext|authSession|sessionContext|currentUser)$/i

type Operation = { node: Node; kind: 'auth' | 'security' | 'hmac' | 'timing'; start: number; end: number }

// signedIn() is also used for display. Only treat an explicit denial as enforcement.
function deniesAccess(call: Node) {
  const test = call.parent?.type === 'unary_expression' ? call.parent : call
  const branch = test.parent?.parent
  if (branch?.type !== 'if_statement' || branch.childForFieldName('condition')?.id !== test.parent?.id) return false
  let body = branch.childForFieldName('consequence')
  if (body?.type === 'statement_block') body = body.namedChildren.find(c => c?.type !== 'comment') ?? null
  return body?.type === 'throw_statement' ||
    (body?.type === 'return_statement' && body.firstNamedChild?.type === 'false')
}

// Route builders receive middleware as a value. Compare where the check runs
// without treating an unrelated handler rename as a new authentication check.
function routeCheck(call: Node, callee: Node, method: string) {
  if (!/^(use|all|get|post|put|patch|delete|options|head)$/.test(method)) return
  const receiver = callee.childForFieldName('object')?.text
  if (receiver !== 'router' && receiver !== 'app') return
  const args = call.childForFieldName('arguments')?.namedChildren.filter(c => c && c.type !== 'comment') ?? []
  const checks: string[] = []
  for (const [index, arg] of args.entries()) {
    if (arg?.type === 'identifier' && accessCheck.test(arg.text)) {
      checks.push(String(index), arg.text)
    }
  }
  if (checks.length) return [receiver, method, args[0]?.type === 'string' ? args[0].text : '', ...checks]
}

// Include the data fed to a chained HMAC and a direct inversion of the check.
function operationRoot(node: Node, kind: Operation['kind']) {
  if (kind === 'hmac') {
    while (node.parent?.type === 'member_expression') {
      const member = node.parent
      const name = member.childForFieldName('property')?.text
      if ((name !== 'update' && name !== 'digest') || member.parent?.type !== 'call_expression') break
      node = member.parent
    }
  }
  if (kind !== 'security' && node.parent?.type === 'unary_expression' &&
      node.parent.childForFieldName('operator')?.text === '!') return node.parent
  return node
}

// Reuse the normalized executable tokens, including arguments and the receiver.
// An outer call already covers any nested calls of the same kind.
function operations(calls: Operation[], logic: (string | number)[]) {
  const tokens = []
  let end = 0
  for (const call of calls) {
    if (call.start < end) continue
    tokens.push(logic.slice(call.start, call.end))
    end = call.end
  }
  return JSON.stringify(tokens)
}

// A component can read useAuth() and hold unrelated form state. Require an
// authentication binding on the context or state initializer itself.
function managesAuth(call: Node): boolean {
  const declarator = call.parent
  if (declarator?.type !== 'variable_declarator') return false
  const binding = declarator.childForFieldName('name')
  if (!binding) return false
  if (binding.type === 'identifier') return authBinding.test(binding.text)
  return binding.namedChildren.some(child => child?.type === 'identifier' && authBinding.test(child.text))
}

// Include punctuation, operator tokens, literal contents, comments and tree nesting.
// Comparing only named nodes (or node.toString()) loses operators and literal values.
function namedExports(root: Node) {
  const names = new Set<string>()
  for (const node of root.namedChildren) {
    if (node?.type !== 'export_statement' || node.children.some(c => c?.type === 'default')) continue
    // A star export can replace a declaration with an equivalent re-export.
    if (node.children.some(c => c?.type === '*')) return
    const declaration = node.childForFieldName('declaration')
    const name = declaration?.childForFieldName('name')
    if (name) names.add(name.text)
    for (const child of declaration?.namedChildren ?? []) {
      if (child?.type !== 'variable_declarator') continue
      const id = child.childForFieldName('name')
      if (id?.type === 'identifier') names.add(id.text)
    }
    for (const spec of node.firstNamedChild?.type === 'export_clause' ? node.firstNamedChild.namedChildren : []) {
      const id = spec?.childForFieldName('alias') ?? spec?.childForFieldName('name')
      if (id) names.add(id.text)
    }
  }
  return names
}

function syntax(parser: Parser, text: string) {
  if (text.includes('\0') || text.includes('\uFFFD')) return
  const tree = parser.parse(text)
  if (!tree) {
    parser.reset()
    return
  }
  try {
    if (tree.rootNode.hasError) return
    const full: (string | number)[] = []
    const logic: (string | number)[] = []
    const constants = new Map<string, string>()
    const calls: Operation[] = []
    const routes: { node: Node; check: string[] }[] = []
    const roots = new Map<number, Operation>()
    let authState = false
    let bounded = true

    function visit(node: Node, depth: number, inLogic: boolean, ignored = false) {
      if (!bounded || depth > 256 || full.length > tokenLimit) {
        bounded = false
        return
      }
      const type = node.type
      ignored ||= erased.has(type)
      const start = logic.length
      const callee = !ignored && type === 'call_expression' && node.childForFieldName('function')
      if (callee) {
        const name = callee.childForFieldName('property') ?? callee
        if (name.type === 'identifier' || name.type === 'property_identifier') {
          const method = name.text
          const check = routeCheck(node, callee, method)
          if (check) routes.push({ node, check })
          const jwt = /^(sign|verify)$/.test(method) &&
            /^(jwt|jsonwebtoken|jwtService)$/i.test(callee.childForFieldName('object')?.text ?? '')
          const denial = /^(is)?signedIn$/i.test(method) && deniesAccess(node)
          const kind = jwt || tokenOperation.test(method) || accessCheck.test(method) || denial ? 'auth' :
            securityCall.test(method) ? 'security' :
            method === 'createHmac' ? 'hmac' : method === 'timingSafeEqual' ? 'timing' : undefined
          if (kind) {
            const call: Operation = { node, kind, start, end: 0 }
            roots.set(operationRoot(node, kind).id, call)
            calls.push(call)
          }
          authState ||= stateApi.test(method) && managesAuth(node)
        }
      }
      inLogic ||= executable.has(type)
      const destinations = [full]
      if (!ignored && inLogic) destinations.push(logic)
      const id = node.typeId
      for (const parts of destinations) parts.push(id)
      if (!node.childCount) {
        const token = node.text
        for (const parts of destinations) parts.push(token)
      } else {
        const children = node.children
        const value = type === 'variable_declarator' ? node.childForFieldName('value') :
          type === 'arrow_function' ? node.childForFieldName('body') : undefined
        for (const [i, child] of children.entries()) {
          if (!child) continue
          if ((type === 'export_clause' || type === 'named_imports') &&
              child.type === ',' && children[i + 1]?.type === '}') continue
          visit(child, depth + 1, inLogic || child.id === value?.id, ignored)
        }
      }
      for (const parts of destinations) parts.push(-1)
      // A declarator contributes only its initializer to the executable tokens.
      // Keep these separate so changing a sibling does not implicate every export.
      if (type === 'variable_declarator' && logic.length > start) {
        const declaration = node.parent
        if (declaration?.parent?.type === 'export_statement' && declaration.parent.parent?.type === 'program' &&
            declaration.childForFieldName('kind')?.type === 'const') {
          const name = node.childForFieldName('name')
          if (name?.type === 'identifier') constants.set(name.text, JSON.stringify(logic.slice(start)))
        }
      }
      const call = roots.size && roots.get(node.id)
      if (call) {
        call.start = start
        call.end = logic.length
        roots.delete(node.id)
      }
    }
    visit(tree.rootNode, 0, false)
    if (!bounded) return
    const pair = calls.some(c => c.kind === 'hmac') && calls.some(c => c.kind === 'timing')
    const auth = calls.filter(c => c.kind === 'auth' || (pair && (c.kind === 'hmac' || c.kind === 'timing')))
    const security = calls.filter(c => c.kind === 'security')
    const guards = guardSignature(tree.rootNode, [...auth, ...routes].map(c => c.node), erased, tokenLimit)
    if (guards === undefined) return
    return {
      full: JSON.stringify(full), logic: JSON.stringify(logic), authState, guards, constants,
      exports: namedExports(tree.rootNode),
      enforcement: auth.length ? operations(auth, logic) : undefined,
      routes: routes.length ? JSON.stringify(routes.map(r => r.check)) : undefined,
      sensitive: operations(security, logic),
      chain: text.includes('@angular/common/http') ? interceptors(tree.rootNode) : [],
    }
  } finally {
    tree.delete()
  }
}

// Compare complete files, even when GitHub truncates the textual patch.
export function classify(parser: Parser, file: Change, before?: string, after?: string,
  onRegistration?: (source: string) => void, onConstant?: (name: string) => void,
  onRemovedExport?: (name: string) => void): Edit {
  if (!['modified', 'added', 'removed'].includes(file.status)) return 'unknown'
  if (file.status === 'added') before = ''
  if (file.status === 'removed') after = ''
  if (before === undefined || after === undefined || before === after) return 'unknown'
  const old = syntax(parser, before)
  const next = syntax(parser, after)
  if (!old || !next) return 'unknown'
  if (old.exports && next.exports && onRemovedExport) {
    for (const name of old.exports) if (!next.exports.has(name)) onRemovedExport(name)
  }
  if (old.full === next.full && file.status === 'modified') {
    // Line-oriented tool directives can change meaning even if token order stays fixed.
    if (/@ts-|eslint-|sourceMappingURL|istanbul ignore|prettier-ignore/.test(before)) return 'other'
    return 'formatting'
  }
  const registrations = changedRegistrations(old.chain, next.chain)
  if (onRegistration) for (const source of registrations) onRegistration(source)
  if (onConstant) {
    for (const name of new Set([...old.constants.keys(), ...next.constants.keys()])) {
      if (old.constants.get(name) !== next.constants.get(name)) onConstant(name)
    }
  }
  // Removing a check is as important as introducing one. A UI role cannot hide it.
  if (old.enforcement !== next.enforcement || old.routes !== next.routes) return 'auth-enforcement'
  if (old.sensitive !== next.sensitive) return 'security-call'
  if (registrations.size) return 'interceptor-registration'
  if (old.guards !== next.guards) return 'auth-guard'
  if (old.logic !== next.logic) {
    if (old.authState || next.authState) return 'auth-state'
    if (old.enforcement || old.routes) return 'auth-other'
    return 'logic'
  }
  return 'other'
}
