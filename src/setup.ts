import { createHash } from 'node:crypto'
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { repository } from './local.ts'

const source = resolve(import.meta.dirname, '..')
const marker = '.diffkite-install.json'

function digest(data: Buffer) {
  return createHash('sha256').update(data).digest('hex')
}

function safeDirectory(root: string, path: string) {
  let dir = root
  for (const piece of path.split('/')) {
    dir = join(dir, piece)
    const stat = lstatSync(dir, { throwIfNoEntry: false })
    if (stat && !stat.isDirectory()) throw new Error('Expected an ordinary directory at ' + dir)
  }
  return dir
}

function runtime(action: boolean) {
  const files = new Map<string, Buffer>()
  for (const path of readdirSync(join(source, 'dist'))) {
    if (path === (action ? 'index.mjs' : 'cli.mjs') || path.endsWith('.wasm') || path.endsWith('.txt') ||
        (!action && path === 'dashboard.html')) {
      files.set((action ? 'dist/' : 'runtime/') + path, readFileSync(join(source, 'dist', path)))
    }
  }
  files.set('LICENSE', readFileSync(join(source, 'LICENSE')))
  if (action) files.set('action.yml', readFileSync(join(source, 'action.yml')))
  else for (const path of ['SKILL.md', 'agents/openai.yaml', 'scripts/diffkite.mjs']) {
    files.set(path, readFileSync(join(source, 'skills/diffkite', path)))
  }
  return files
}

// Never replace a user-owned skill or discard edits to a managed copy.
function preflight(dir: string) {
  if (!existsSync(dir)) return false
  const refuse = () => { throw new Error('Existing or modified files at ' + dir + '. Move them aside before running setup.') }
  const manifest = join(dir, marker)
  if (!lstatSync(manifest, { throwIfNoEntry: false })?.isFile()) return refuse()
  const saved = JSON.parse(readFileSync(manifest, 'utf8'))
  function check(path: string) {
    for (const item of readdirSync(join(dir, path), { withFileTypes: true })) {
      const name = path + item.name
      if (item.isDirectory()) check(name + '/')
      else if (!item.isFile() || (name !== marker && saved[name] !== digest(readFileSync(join(dir, name))))) refuse()
    }
  }
  check('')
  return true
}

function install(dir: string, files: Map<string, Buffer>, remove: boolean) {
  const exists = preflight(dir)
  if (remove) {
    if (exists) rmSync(dir, { recursive: true })
    return
  }
  mkdirSync(dirname(dir), { recursive: true })
  const tmp = mkdtempSync(dir + '-')
  const old = tmp + '-old'
  try {
    for (const [name, data] of files) {
      mkdirSync(dirname(join(tmp, name)), { recursive: true })
      writeFileSync(join(tmp, name), data)
    }
    writeFileSync(join(tmp, marker), JSON.stringify(Object.fromEntries([...files].map(([p, data]) => [p, digest(data)]))))
    if (exists) renameSync(dir, old)
    try { renameSync(tmp, dir) } catch (error) {
      if (exists) renameSync(old, dir)
      throw error
    }
    if (exists) rmSync(old, { recursive: true })
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}

export function setup(agent = 'both', project = false, remove = false) {
  if (!['claude', 'codex', 'both'].includes(agent)) throw new Error('Use --agent claude, codex or both.')
  const root = project ? repository() : homedir()
  const targets = [
    { agent: 'claude', path: '.claude/skills/diffkite', prompt: '/diffkite review' },
    { agent: 'codex', path: '.agents/skills/diffkite', prompt: '$diffkite review' },
  ].filter(t => agent === 'both' || agent === t.agent).map(t => ({ ...t, path: safeDirectory(root, t.path) }))
  for (const t of targets) preflight(t.path)
  const files = remove ? new Map() : runtime(false)
  for (const t of targets) install(t.path, files, remove)
  return targets.map(t => (remove ? 'Removed ' : 'Installed ') + t.path +
    (remove ? '' : '\n  Open a new session and try ' + t.prompt)).join('\n')
}

export function setupGitHub() {
  const root = repository()
  const dir = safeDirectory(root, '.github/actions/diffkite')
  const workflows = safeDirectory(root, '.github/workflows')
  const file = join(workflows, 'diffkite.yml')
  const workflow = readFileSync(join(source, '.github/workflows/diffkite.yml'), 'utf8')
    .replace('uses: ./\n', 'uses: ./.github/actions/diffkite\n')
  const existing = lstatSync(file, { throwIfNoEntry: false })
  if (existing && (!existing.isFile() || readFileSync(file, 'utf8') !== workflow)) {
    throw new Error('Keeping existing workflow at ' + file)
  }
  install(dir, runtime(true), false)
  mkdirSync(workflows, { recursive: true })
  if (!existing) writeFileSync(file, workflow, { flag: 'wx' })
  return 'Installed the local Action and workflow. Review and commit .github/actions/diffkite and ' + file
}
