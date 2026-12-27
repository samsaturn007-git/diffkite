import type { Node } from '@vscode/tree-sitter-wasm'

type Binding = { source: string; name: string }
type Registration = Binding & { kind: 'useClass' | 'useExisting' | 'function' | 'di' }
const angular = '@angular/common/http'

// Compare the original export name so changing an import alias is harmless.
function bindings(root: Node) {
  const result = new Map<string, Binding>()
  for (const statement of root.namedChildren) {
    if (statement?.type !== 'import_statement' || statement.children.some(c => c?.type === 'type')) continue
    const source = statement.childForFieldName('source')?.text.slice(1, -1)
    if (!source) continue
    const clause = statement.namedChildren.find(c => c?.type === 'import_clause')
    const defaultName = clause?.namedChildren.find(c => c?.type === 'identifier')
    if (defaultName) result.set(defaultName.text, { source, name: 'default' })
    for (const spec of clause?.descendantsOfType('import_specifier') ?? []) {
      if (!spec || spec.firstChild?.type === 'type') continue
      const name = spec.childForFieldName('name')!.text
      result.set(spec.childForFieldName('alias')?.text ?? name, { source, name })
    }
  }
  return result
}

function property(object: Node, key: string) {
  return object.namedChildren.find(c => c?.type === 'pair' && c.childForFieldName('key')?.text === key)
    ?.childForFieldName('value')
}

// Restrict the signal to app-level provider arrays. A route, a component or
// a TestBed can provide an entirely separate HTTP client.
function appProviders(root: Node, imports: Map<string, Binding>) {
  const arrays: Node[] = []
  for (const node of root.descendantsOfType(['call_expression', 'variable_declarator'])) {
    if (!node) continue
    let config: Node | null | undefined
    if (node.type === 'call_expression') {
      const fn = node.childForFieldName('function')
      if (fn?.type !== 'identifier') continue
      const binding = imports.get(fn.text)
      if (binding ? binding.source !== '@angular/platform-browser' || binding.name !== 'bootstrapApplication' :
        fn.text !== 'bootstrapApplication') continue
      config = node.childForFieldName('arguments')?.namedChildren.filter(c => c?.type !== 'comment')[1]
    } else if (node.type === 'variable_declarator' && node.childForFieldName('type')?.text.match(/\bApplicationConfig\b/)) {
      config = node.childForFieldName('value')
    }
    if (config?.type !== 'object') continue
    const list = property(config, 'providers')
    if (list?.type === 'array') arrays.push(list)
  }
  return arrays
}

export function interceptors(root: Node): Registration[] {
  const imports = bindings(root)
  const chain: Registration[] = []
  function api(node: Node | null | undefined, name: string) {
    const binding = node?.type === 'identifier' && imports.get(node.text)
    return binding && binding.source === angular && binding.name === name
  }
  function register(node: Node | null | undefined, kind: Registration['kind']) {
    if (node?.type !== 'identifier') return
    const binding = imports.get(node.text) ?? { source: '', name: node.text }
    chain.push({ ...binding, kind })
  }
  for (const list of appProviders(root, imports)) {
    for (const provider of list.namedChildren) {
      if (provider?.type === 'object' && api(property(provider, 'provide'), 'HTTP_INTERCEPTORS')) {
        const key = property(provider, 'useClass') ? 'useClass' : 'useExisting'
        register(property(provider, key), key)
      }
      if (provider?.type !== 'call_expression' || !api(provider.childForFieldName('function'), 'provideHttpClient')) continue
      for (const feature of provider.childForFieldName('arguments')?.namedChildren ?? []) {
        if (feature?.type !== 'call_expression') continue
        const fn = feature.childForFieldName('function')
        if (api(fn, 'withInterceptorsFromDi')) chain.push({ source: '', name: 'withInterceptorsFromDi', kind: 'di' })
        if (!api(fn, 'withInterceptors')) continue
        const array = feature.childForFieldName('arguments')?.namedChildren.find(c => c?.type === 'array')
        for (const item of array?.namedChildren ?? []) register(item, 'function')
      }
    }
  }
  return chain
}

// Compare by position so a reorder is visible, without promoting every import
// in the bootstrap file. Include both sides of a replacement or removal.
export function changedRegistrations(before: Registration[], after: Registration[]) {
  const sources = new Set<string>()
  for (let i = 0; i < Math.max(before.length, after.length); i++) {
    const a = before[i], b = after[i]
    if (a && b && a.source === b.source && a.name === b.name && a.kind === b.kind) continue
    if (a) sources.add(a.source)
    if (b) sources.add(b.source)
  }
  return sources
}
