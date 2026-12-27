import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { closeSync, constants, fstatSync, openSync, readSync, realpathSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { analyze, type Sources } from './impact.ts'
import { configFile, sourceFile } from './resolver.ts'
import { policyFiles, rank, sensitivePaths } from './risk.ts'
import type { Change, Report } from './model.ts'

export type Selection = { staged?: boolean; unstaged?: boolean; base?: string; head?: string; tracked?: boolean }
export type Snapshot = Sources & { report: Report; scope: string; revision: string; selection?: Selection }

const limit = 256 * 1024
const maxBytes = 24 * 1024 * 1024
const excluded = /(^|\/)(?:node_modules|\.git)\/|\.min\.js$|(^|\/)(?:\.env(?:\.|$)|\.npmrc$|\.netrc$|id_rsa$)|\.(?:pem|key|p12)$/i
const textFile = /\.(?:md|rst|txt|css|scss|html?|vue|svelte|jsonc?|ya?ml|toml|sql|sh|rb|rs|php|kt|cs|c|h|cpp|swift|tf|xml|graphql)$/i
const eligible = (path: string) => !excluded.test(path) && (sourceFile.test(path) || configFile.test(path) || textFile.test(path))

function git(cwd: string, args: string[], input?: string) {
  return execFileSync('git', ['-c', 'core.fsmonitor=false', '--no-optional-locks', ...args], {
    cwd, input, maxBuffer: 40 * 1024 * 1024, timeout: 30_000, stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0', GIT_OPTIONAL_LOCKS: '0' },
  })
}

export function repository(cwd = process.cwd()) {
  try {
    return realpathSync(git(cwd, ['rev-parse', '--show-toplevel']).toString().replace(/\r?\n$/, ''))
  } catch {
    throw new Error('Run Diffkite inside a Git working tree with Git on PATH.')
  }
}

function records(root: string, ...args: string[]) {
  const list = git(root, args).toString().split('\0')
  list.pop()
  return list
}

function tree(root: string, ref: string) {
  const map = new Map<string, string>()
  if (ref === 'empty') return map
  const entries = ref === 'index' || ref === 'worktree'
    ? records(root, 'ls-files', '-s', '-z') : records(root, 'ls-tree', '-r', '-z', ref)
  for (const entry of entries) {
    const [meta] = entry.split('\t', 1)
    const [mode, type, id] = meta!.split(' ')
    if (ref === 'index' && id !== '0') throw new Error('Resolve merge conflicts before reviewing the index.')
    if (mode!.startsWith('100')) map.set(entry.slice(meta!.length + 1), type === 'blob' ? id! : type!)
  }
  return map
}

// Batch by object ID rather than revision:path so newlines and colon-prefixed names are inert.
function load(root: string, ref: string, paths: string[], objects: Map<string, string>) {
  const sources = new Map<string, string>()
  let bytes = 0, skipped = paths.length > 4000
  paths = paths.slice(0, 4000)
  function accept(path: string, data: Buffer) {
    if (data.includes(0) || (policyFiles.includes(path) && data.length > 32768)) {
      skipped = true
      return
    }
    sources.set(path, data.toString())
  }
  if (ref === 'worktree') {
    for (const path of paths) {
      let fd
      try {
        const file = join(root, path)
        if (relative(root, realpathSync(file)) !== path.split('/').join(sep)) throw new Error()
        fd = openSync(file, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0))
        const stat = fstatSync(fd)
        if (!stat.isFile() || stat.size > limit || bytes + stat.size > maxBytes) throw new Error()
        const data = Buffer.alloc(stat.size)
        if (readSync(fd, data) !== data.length) throw new Error()
        bytes += stat.size
        accept(path, data)
      } catch {
        skipped = true
      } finally {
        if (fd !== undefined) closeSync(fd)
      }
    }
  } else {
    const names = paths.filter(path => objects.has(path))
    const batch = (list: string[], flag: string) => git(root, ['cat-file', flag],
      list.map(path => objects.get(path) + '\n').join(''))
    if (names.length) {
      const sizes = batch(names, '--batch-check=%(objectsize)').toString().split('\n')
      const fit = names.filter((_, i) => {
        const size = Number(sizes[i])
        if (size <= limit && bytes + size <= maxBytes) {
          bytes += size
          return true
        }
        skipped = true
        return false
      })
      if (fit.length) {
        const data = batch(fit, '--batch')
        let offset = 0
        for (const path of fit) {
          const end = data.indexOf(10, offset)
          const size = Number(data.toString('ascii', offset, end).split(' ')[2])
          if (!Number.isInteger(size) || end < 0) throw new Error('Incomplete Git snapshot.')
          accept(path, data.subarray(end + 1, end + 1 + size))
          offset = end + size + 2
        }
      }
    }
  }
  return { sources, skipped }
}

function changesBetween(root: string, base: string, head: string): Change[] {
  const args = head === 'index' ? ['--cached'] : head === 'worktree' ? [] : [head]
  if (base !== 'index' && base !== 'empty') args.unshift(base)
  const list = records(root, 'diff', '--no-ext-diff', '--no-textconv', '--ignore-submodules=dirty',
    '--find-renames', '--raw', '--numstat', '-z', ...args, '--')
  let i = 0
  const files: Change[] = []
  while (list[i]?.startsWith(':')) {
    const status = list[i++]!.split(' ').at(-1)![0]
    if (status === 'U') throw new Error('Resolve merge conflicts before reviewing changes.')
    const previous_filename = status === 'R' ? list[i++]! : undefined
    const filename = list[i++]!
    files.push({ filename, previous_filename, additions: 0, deletions: 0, status:
      status === 'R' ? 'renamed' : status === 'D' ? 'removed' : status === 'A' ? 'added' : 'modified' })
  }
  for (const file of files) {
    const [added, deleted] = list[i++]!.split('\t', 2)
    file.additions = Number(added) || 0
    file.deletions = Number(deleted) || 0
    if (file.previous_filename) i += 2
  }
  return files
}

export async function local(options: Selection = {}, cwd = process.cwd(), historyFile?: string): Promise<Snapshot> {
  const root = repository(cwd)
  const { staged, unstaged, head: requested, base: branch, tracked } = options
  if (requested === '' || branch === '') throw new Error('Specify a nonempty Git revision.')
  if ((staged && unstaged) || (unstaged && branch) || (requested && (staged || unstaged))) {
    throw new Error('Choose one snapshot. --unstaged compares only against the index.')
  }
  function commit(ref: string) {
    try {
      return git(root, ['rev-parse', '--verify', '--end-of-options', ref + '^{commit}']).toString().trim()
    } catch {
      throw new Error('Unknown Git revision. Check the ref and fetch missing history first.')
    }
  }
  let current = 'empty'
  try { current = commit('HEAD') } catch {
    if (git(root, ['rev-parse', '--is-inside-work-tree']).toString().trim() !== 'true') throw new Error('No working tree.')
  }
  const head = requested ? commit(requested) : staged ? 'index' : 'worktree'
  let base = unstaged ? 'index' : current
  if (branch) {
    if (current === 'empty' && !requested) throw new Error('A branch comparison needs a commit.')
    base = git(root, ['merge-base', commit(branch), requested ? head : current]).toString().trim()
  }
  const changed = base === 'empty' && head === 'worktree'
    ? records(root, 'ls-files', '--cached', '--deduplicate', '-z').filter(path => {
      try { realpathSync(join(root, path)); return true } catch { return false }
    }).map((filename): Change => ({ filename, status: 'added', additions: 0, deletions: 0 }))
    : changesBetween(root, base, head)
  const fresh = head === 'worktree' && !tracked ? records(root, 'ls-files', '--others', '--exclude-standard', '-z') : []
  const ignore = historyFile && realpathSync(resolve(cwd, historyFile))
  const deleted = new Map(changed.filter(f => f.status === 'removed').map(f => [f.filename, f]))
  for (const filename of fresh) {
    if (join(root, filename) === ignore) continue
    // A staged deletion followed by an untracked replacement is one net change against HEAD.
    const replacement = deleted.get(filename)
    if (replacement) replacement.status = 'modified'
    else changed.push({ filename, status: 'untracked', additions: 0, deletions: 0 })
  }
  const old = tree(root, base)
  const next = tree(root, head)
  const warnings: string[] = []
  const prior = new Set<string>(), wanted = new Set<string>()
  const basePolicy = policyFiles.find(path => old.has(path))
  if (basePolicy) prior.add(basePolicy)
  for (const { filename, status, previous_filename } of changed) {
    const path = previous_filename ?? filename
    if (eligible(path) && old.has(path)) prior.add(path)
    if (status === 'removed') next.delete(filename)
    else if (eligible(filename)) wanted.add(filename)
  }
  for (const path of next.keys()) {
    if (!excluded.test(path) && (sourceFile.test(path) || configFile.test(path))) wanted.add(path)
  }
  const left = load(root, base, [...prior], old), right = load(root, head, [...wanted], next)
  const before = left.sources, after = right.sources
  if (left.skipped || right.skipped) warnings.push('Partial source scan. Some files are binary, unreadable or exceed scan limits.')
  let patterns: ReturnType<typeof sensitivePaths> = []
  const policy = basePolicy ?? policyFiles.find(path => wanted.has(path))
  if (policy) {
    const config = (basePolicy ? before : after).get(policy)
    if (config === undefined) warnings.push('Could not read ' + policy + '.')
    else try { patterns = sensitivePaths(config) } catch { warnings.push('Invalid ' + policy + '. Only built-in rules ran.') }
  }
  const hash = createHash('sha256').update(base).update(head)
  for (const change of changed) {
    const text = after.get(change.filename)
    if ((change.status === 'untracked' || deleted.has(change.filename) || (base === 'empty' && head === 'worktree')) && text) {
      change.additions = text.split('\n').length - Number(text.endsWith('\n'))
    }
    if (change.status === 'untracked') {
      change.status = 'added'
      change.untracked = true
    }
    if (base === 'index') hash.update(old.get(change.previous_filename ?? change.filename) ?? '')
    if (head === 'index') hash.update(next.get(change.filename) ?? '')
    hash.update(JSON.stringify(change)).update('\0').update(text ?? '').update('\0')
  }
  const graph = await analyze(changed, after, before)
  for (const file of changed) file.edit = graph.edits?.get(file.filename)
  if (changed.some(f => f.edit === 'unknown' && f.status !== 'renamed') ||
      graph.scanned < [...after.keys()].filter(path => sourceFile.test(path)).length) {
    warnings.push('Some syntax or import comparisons were unavailable. Check the affected files manually.')
  }
  const report = { base, head, url: '', total: changed.length, warnings, impact: graph,
    lines: changed.reduce((n, f) => n + f.additions + f.deletions, 0), files: rank(changed, patterns, graph.edges) }
  const scope = requested ? 'commits' : staged ? 'staged' : unstaged ? 'unstaged' : 'working tree'
  return { report, before, after, scope, revision: hash.digest('hex'), selection: options }
}
