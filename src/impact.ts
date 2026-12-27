import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { entries } from 'tar'
import ts from '@vscode/tree-sitter-wasm'
import type { Change, Edge, Edit, Impact, Pull, Usage } from './model.ts'
import { classify } from './edits.ts'
import { imports, record } from './imports.ts'
import { isTestPath } from './risk.ts'
import { configFile, indirectImpact, js, languageImports, resolver, sourceFile } from './resolver.ts'

export type Sources = { after: Map<string, string>; before: Map<string, string> }
const maxSources = 4000
const MiB = 1024 * 1024

// The packaged Action ships the WASM files next to its entry point.
const dir = existsSync(join(import.meta.dirname, 'tree-sitter.wasm'))
  ? import.meta.dirname
  : dirname(fileURLToPath(import.meta.resolve('@vscode/tree-sitter-wasm')))

async function loadParsers() {
  await ts.Parser.init({ locateFile: name => join(dir, name) })
  async function make(language: string) {
    const parser = new ts.Parser()
    parser.setLanguage(await ts.Language.load(join(dir, 'tree-sitter-' + language + '.wasm')))
    parser.setTimeoutMicros(150_000)
    return parser
  }
  const typescript = await make('typescript')
  const tsx = await make('tsx')
  const javascript = await make('javascript')
  const python = await make('python')
  const go = await make('go')
  const java = await make('java')
  return (path: string) => {
    if (path.endsWith('.py')) return python
    if (path.endsWith('.go')) return go
    if (path.endsWith('.java')) return java
    if (/\.[cm]?jsx?$/i.test(path)) return javascript
    return /tsx$/i.test(path) ? tsx : typescript
  }
}
let parsers: ReturnType<typeof loadParsers> | undefined

export async function analyze(changes: Change[], sources: Map<string, string>, before?: Map<string, string>): Promise<Impact> {
  const parserFor = await (parsers ??= loadParsers())
  const paths = new Set(sources.keys())
  const changed = new Map<string, string>()
  for (const { filename, previous_filename } of changes) {
    changed.set(filename, filename)
    paths.add(filename)
    if (previous_filename) {
      changed.set(previous_filename, filename)
      paths.add(previous_filename)
    }
  }
  const resolve = resolver(sources, paths)
  const otherImports = languageImports(paths, sources)
  const edits = new Map<string, Edit>()
  const interceptors = new Set<string>()
  const constants = new Map<string, Set<string>>()
  const removed = new Map<string, Set<string>>()
  const brokenImports: NonNullable<Impact['brokenImports']> = []
  for (const file of changes) {
    if (!js.test(file.filename)) continue
    const path = file.filename
    const names = new Set<string>()
    const missing = new Set<string>()
    const edit = classify(parserFor(path), file, before?.get(path), sources.get(path), specifier => {
      if (isTestPath(path)) return
      const resolved = resolve(path, specifier)
      const target = resolved && changed.get(resolved)
      if (target && !isTestPath(target)) interceptors.add(target)
    }, name => names.add(name), name => missing.add(name))
    if (missing.size) removed.set(path, missing)
    edits.set(path, edit)
    if (names.size && !isTestPath(path)) constants.set(path, names)
  }
  // Apply registration evidence after classification so input order cannot
  // override a direct enforcement edit, formatting check or missing comparison.
  for (const path of interceptors) {
    const edit = edits.get(path)
    if (edit === 'logic' || edit === 'auth-other' || edit === 'auth-state') {
      edits.set(path, 'interceptor-registration')
    }
  }
  const all: Edge[] = []
  let scanned = 0
  for (const [importer, text] of sources) {
    if (!sourceFile.test(importer)) continue
    const parser = parserFor(importer)
    if (!js.test(importer)) {
      const targets = otherImports(parser, importer, text)
      if (!targets) continue
      scanned++
      for (const [path, kind] of targets) {
        const target = changed.get(path) ?? path
        if (target !== importer) all.push({ importer, target, kind })
      }
      continue
    }
    const specifiers = imports(parser, text, constants.size && !isTestPath(importer) ? {
      lookup(source) {
        const path = resolve(importer, source)
        const names = path && constants.get(path)
        if (path && path !== importer && names) return { path, names }
      },
      use(target, kind) {
        const edit = edits.get(target)
        if (edit === 'logic' || edit === 'auth-other' || edit === 'auth-state' || edit === 'other') {
          edits.set(target, kind)
        } else if ((edit === 'token-lifetime' || edit === 'bearer-parsing') && edit !== kind) {
          edits.set(target, 'auth-constants')
        }
      },
    } : undefined, removed.size ? (source, name, line) => {
      const target = resolve(importer, source)
      if (target && removed.get(target)?.has(name)) brokenImports.push({ importer, target, name, line })
    } : undefined)
    if (!specifiers) continue
    scanned++
    const targets = new Map<string, Usage>()
    for (const [specifier, kind] of specifiers) {
      const path = resolve(importer, specifier)
      const target = path && (changed.get(path) ?? path)
      if (target && importer !== target) record(targets, target, kind)
    }
    for (const [target, kind] of targets) all.push({ importer, target, kind })
  }
  const edges = all.filter(edge => changed.has(edge.target))
  const indirect = indirectImpact(all, changes.map(file => file.filename))
  return { edges, scanned, edits, indirect, brokenImports, callers: Map.groupBy(all, edge => edge.target) }
}

async function archive(url: string, token?: string, wanted?: Set<string>) {
  const options: RequestInit = { headers: token ? { Authorization: 'Bearer ' + token } : {},
    signal: AbortSignal.timeout(90_000) }
  // GitHub sometimes returns a temporary gateway error while preparing a large archive.
  let response = await fetch(url, options)
  if (response.status >= 500) {
    await response.body?.cancel()
    response = await fetch(url, options)
  }
  if (!response.ok || !response.body) throw new Error('Missing source archive')
  const sources = new Map<string, string>()
  let bytes = 0, sourceBytes = 0, skipped = false
  // Only read regular files as text. No extraction, checkout, hooks or project dependencies.
  for await (const entry of entries(response.body, { strict: true })) {
    bytes += entry.size
    if (bytes > 256 * MiB || sources.size >= maxSources) {
      skipped = true
      break
    }
    const path = entry.path.slice(entry.path.indexOf('/') + 1)
    if (wanted && !wanted.has(path)) continue
    if (entry.type !== 'File' || (!sourceFile.test(path) && !configFile.test(path)) || /(^|\/)node_modules\/|\.min\.js$/.test(path)) continue
    if (entry.size > 256 * 1024 || sourceBytes + entry.size > 24 * MiB) {
      skipped = true
      continue
    }
    sourceBytes += entry.size
    sources.set(path, await entry.text())
  }
  return { sources, skipped }
}

export async function impact(
  pull: Pull, head: string, changes: Change[], mergeBase: () => Promise<string>, token?: string, context?: Sources,
): Promise<Impact> {
  if (!changes.some(file => sourceFile.test(file.filename) || sourceFile.test(file.previous_filename ?? ''))) {
    return { edges: [], scanned: 0 }
  }
  const base = process.env.GITHUB_API_URL ?? 'https://api.github.com'
  const url = base + '/repos/' + pull.owner + '/' + pull.repo + '/tarball/'
  const { sources, skipped } = await archive(url + head, token)
  const wanted = new Set(changes.filter(file => sourceFile.test(file.filename) &&
    (file.status === 'modified' || file.status === 'removed')).map(file => file.filename))
  // The branch tip may have advanced since the PR diverged. Only compare with its merge base.
  let previous: Map<string, string> | undefined
  if (wanted.size) {
    try {
      previous = (await archive(url + await mergeBase(), token, wanted)).sources
    } catch {
      // Preserve the head graph and fall back to metadata when source history is unavailable.
    }
  }
  if (context) {
    context.after = sources
    if (previous) context.before = previous
  }
  const result = await analyze(changes, sources, previous)
  const notices = []
  if (skipped || result.scanned < [...sources.keys()].filter(path => sourceFile.test(path)).length) {
    notices.push('Partial import map. Some sources exceeded size, count or parsing limits.')
  }
  const incomplete = changes.filter(file => file.status !== 'renamed' && result.edits?.get(file.filename) === 'unknown')
  if (incomplete.length) {
    const count = incomplete.length
    notices.push('Could not compare syntax for ' + count + ' JS/TS ' + (count === 1 ? 'file.' : 'files.') +
      ' Scored using the available metadata and imports.')
  }
  if (notices.length) result.notice = notices.join(' ')
  return result
}
