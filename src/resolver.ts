import { posix } from 'node:path'
import { parse, type ParseError } from 'jsonc-parser'
import type { Parser } from '@vscode/tree-sitter-wasm'
import type { Edge, Usage } from './model.ts'

export const js = /\.[cm]?[jt]sx?$/i
export const sourceFile = /\.(?:[cm]?[jt]sx?|py|java|go)$/i
export const configFile = /^(?:tsconfig\.json|jsconfig\.json|go\.mod)$/
const extensions = ['.ts', '.tsx', '.js', '.jsx', '.mts', '.cts', '.mjs', '.cjs']

export function resolver(sources: Map<string, string>, paths: Set<string>) {
  const config = sources.get('tsconfig.json') ?? sources.get('jsconfig.json')
  const errors: ParseError[] = []
  const options = config && parse(config, errors, { allowTrailingComma: true })?.compilerOptions
  const base = typeof options?.baseUrl === 'string' ? options.baseUrl : undefined
  const aliases = options?.paths && typeof options.paths === 'object' && !errors.length
    ? Object.entries(options.paths).slice(0, 128).sort(([a], [b]) => b.length - a.length) : []
  function find(path: string) {
    if (paths.has(path)) return path
    const stem = path.replace(/\.[cm]?jsx?$/, '')
    for (const prefix of [stem, stem + '/index']) {
      for (const ext of extensions) if (paths.has(prefix + ext)) return prefix + ext
    }
  }
  return (importer: string, name: string) => {
    if (/^\.\.?\//.test(name)) return find(posix.join(posix.dirname(importer), name))
    for (const [pattern, list] of aliases) {
      const [start, end] = pattern.split('*')
      if (!Array.isArray(list) || (end === undefined ? pattern !== name :
        !name.startsWith(start!) || !name.endsWith(end))) continue
      const match = name.slice(start!.length, name.length - (end?.length ?? 0))
      for (const path of list.slice(0, 16)) {
        if (typeof path !== 'string' || path.length > 512) continue
        const resolved = find(posix.join(base ?? '.', path.replace('*', () => match)))
        if (resolved) return resolved
      }
    }
    if (base !== undefined && !errors.length) return find(posix.join(base, name))
  }
}

// Import-level relationships only. A Go import consumes a package, not a specific symbol.
export function languageImports(paths: Set<string>, sources: Map<string, string>) {
  const module = sources.get('go.mod')?.match(/^module\s+(\S+)/m)?.[1]
  const packages = new Map<string, string[]>()
  const classes = new Map<string, string>()
  for (const file of paths) {
    if (module && file.endsWith('.go') && !file.endsWith('_test.go')) {
      const key = posix.join(module, posix.dirname(file))
      const list = packages.get(key) ?? []
      list.push(file)
      packages.set(key, list)
    }
    if (file.endsWith('.java')) {
      const pkg = sources.get(file)?.match(/^\s*package\s+([\w.]+)\s*;/m)?.[1]
      if (pkg) classes.set(pkg + '.' + posix.basename(file, '.java'), file)
    }
  }
  return (parser: Parser, file: string, text: string) => {
    const tree = parser.parse(text)
    if (!tree) {
      parser.reset()
      return
    }
    try {
      if (tree.rootNode.hasError) return
      const targets = new Map<string, Usage>()
      function python(name: string) {
        const prefix = name.match(/^\.+/)?.[0].length ?? 0
        const relative = name.slice(prefix).replaceAll('.', '/')
        const stems = prefix ? [posix.join(posix.dirname(file), '../'.repeat(prefix - 1), relative)]
          : [relative, 'src/' + relative]
        for (const stem of stems) {
          for (const path of [stem + '.py', stem + '/__init__.py']) {
            if (paths.has(path)) return targets.set(path, 'import')
          }
        }
      }
      for (const node of tree.rootNode.descendantsOfType([
        'import_statement', 'import_from_statement', 'import_spec', 'import_declaration',
      ])) {
        if (!node) continue
        if (file.endsWith('.py')) {
          const from = node.childForFieldName('module_name')?.text
          if (from) python(from)
          for (const child of node.childrenForFieldName('name')) {
            const name = child?.childForFieldName('name')?.text ?? child?.text
            if (name) python(from ? from + (from.endsWith('.') ? '' : '.') + name : name)
          }
        } else if (file.endsWith('.java')) {
          const value = node.firstNamedChild?.text ?? ''
          const path = classes.get(value) ?? classes.get(value.slice(0, value.lastIndexOf('.')))
          if (path) targets.set(path, 'import')
        } else if (node.type === 'import_spec') {
          const name = node.childForFieldName('path')?.text.slice(1, -1)
          for (const path of packages.get(name ?? '') ?? []) targets.set(path, 'import')
        }
      }
      return targets
    } finally {
      tree.delete()
    }
  }
}

// Multi-source BFS gives one shortest path back to a change per upstream file.
// Keep this separate from the direct relationships used for scoring.
export function indirectImpact(edges: Edge[], changed: string[]) {
  const incoming = Map.groupBy(edges, edge => edge.target)
  const queue = changed.map(path => ({ path, target: path, depth: 0 }))
  const seen = new Set(changed)
  const indirect = []
  for (const { path, target, depth } of queue) {
    for (const { importer } of incoming.get(path) ?? []) {
      if (seen.has(importer)) continue
      seen.add(importer)
      queue.push({ path: importer, target, depth: depth + 1 })
      if (depth) indirect.push({ importer, via: path, target, depth: depth + 1 })
    }
  }
  return indirect
}
