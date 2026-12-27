import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test, { type TestContext } from 'node:test'
import { local } from '../src/local.ts'
import { analyze } from '../src/impact.ts'
import { runGuide } from '../src/engine.ts'
import { markdown, readHistory } from '../src/guide.ts'

function fixture(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), 'diffkite git-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const git = (...args: string[]) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.org',
    '-c', 'commit.gpgsign=false', ...args], { cwd: dir }).toString()
  const write = (path: string, text: string) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true })
    writeFileSync(join(dir, path), text)
  }
  git('init', '-q', '-b', 'main')
  function commit() { git('add', '.'); git('commit', '-qm', 'fixture') }
  return { dir, git, write, commit }
}

test('unborn and clean repositories, ignored files, sensitive files, paths with controls, symlinks', async t => {
  const { dir, git, write, commit } = fixture(t)
  write('.gitignore', 'private.ts\n')
  write('private.ts', 'export const token="sensitive"')
  write('new\nfile.ts', 'export const item = 1\n')
  write('base.ts', 'export const value = 1\n')
  git('add', 'base.ts')
  write('base.ts', 'export const value = 2\n')
  write('.env', 'NEVER_REPORT=123')
  symlinkSync('private.ts', join(dir, 'link.ts'))
  const staged = await local({ staged: true }, dir)
  assert.deepEqual([...staged.after.keys()], ['base.ts'])
  assert.match(staged.after.get('base.ts')!, /value = 1/)
  const working = await local({}, dir)
  assert.equal(working.report.files.find(f => f.filename === 'new\nfile.ts')?.additions, 1)
  assert.match(working.after.get('base.ts')!, /value = 2/)
  assert.ok(!working.after.has('link.ts') && !working.after.has('.env'))
  assert.ok(!working.report.files.some(f => f.filename === 'private.ts'))
  assert.doesNotMatch(markdown(runGuide(working, 'review', {})), /NEVER_REPORT|new\nfile/)
  commit()
  assert.equal((await local({}, dir)).report.total, 0)
})

test('legacy policy stays in effect during migration and the new policy takes priority on the base', async t => {
  const { dir, write, commit } = fixture(t)
  write('src/ledger.ts', 'export const state = 0\n')
  write('.airisk.json', '{"sensitivePaths":["src/ledger.ts"]}')
  commit()
  write('.diffkite.json', '{"sensitivePaths":[]}')
  write('src/ledger.ts', 'export const state = 1\n')
  const score = async () => (await local({}, dir)).report.files.find(f => f.filename === 'src/ledger.ts')!.score
  assert.ok(await score() >= 90)
  commit()
  write('src/ledger.ts', 'export const state = 2\n')
  assert.ok(await score() < 90)
})

test('staged reads index sources, unstaged uses the index as base and configured policy follows renames', async t => {
  const { dir, write, git, commit } = fixture(t)
  write('src/ledger.ts', 'export const state = 0\n')
  write('src/entry.ts', "import {state} from './ledger'\n")
  write('.diffkite.json', '{"sensitivePaths":["src/ledger.ts"]}')
  commit()
  git('mv', 'src/ledger.ts', 'src/other name.ts')
  write('.diffkite.json', '{"sensitivePaths":[]}')
  write('src/entry.ts', "import {state} from './other name'\n")
  git('add', '.')
  write('src/entry.ts', 'export const state = 1\n')
  write('untracked.ts', "import './src/other name'\n")
  const state = git('status', '--porcelain')
  const staged = await local({ staged: true }, join(dir, 'src'))
  const moved = staged.report.files.find(f => f.status === 'renamed')!
  assert.equal(moved.previous_filename, 'src/ledger.ts')
  assert.ok(moved.score >= 90)
  assert.equal(staged.report.impact.edges[0]?.importer, 'src/entry.ts')
  assert.ok(!staged.after.has('untracked.ts'))
  const unstaged = await local({ unstaged: true, tracked: true }, dir)
  assert.match(unstaged.before.get('src/entry.ts')!, /other name/)
  assert.equal(unstaged.report.total, 1)
  assert.equal((await local({}, dir)).report.impact.edges[0]?.importer, 'untracked.ts')
  assert.equal(git('status', '--porcelain'), state)
  await assert.rejects(local({ unstaged: true, staged: true }, dir), /snapshot/)
  await assert.rejects(local({ base: '--output=abc' }, dir), /revision/)
})

test('branch uses the merge base, --head excludes later and uncommitted files', async t => {
  const { dir, write, git, commit } = fixture(t)
  write('old.ts', 'export const old = true')
  commit()
  git('branch', 'feature')
  write('upstream.ts', 'export const upstream = true')
  commit()
  git('switch', '-q', 'feature')
  git('rm', 'old.ts')
  write('feature.ts', 'export const feature = true')
  commit()
  write('extra.ts', 'export const extra = true')
  const view = await local({ base: 'main', head: 'HEAD' }, dir)
  assert.equal(view.report.total, 2)
  assert.equal(view.report.files.find(f => f.filename === 'old.ts')?.status, 'removed')
  assert.equal(view.before.get('old.ts'), 'export const old = true')
  assert.ok(!view.after.has('extra.ts'))
  assert.equal((await local({ base: 'main' }, dir)).report.total, 3)
})

test('aliases, indirect imports and cycles are mapped without extra direct points', async () => {
  const graph = await analyze([{ filename: 'src/a.ts', additions: 1, deletions: 0, status: 'added' }], new Map([
    ['tsconfig.json', '{// alias\n"compilerOptions":{"baseUrl":".","paths":{"@/*":["src/*"],}}}'],
    ['src/a.ts', "import './b'"],
    ['src/b.ts', "import { run } from '@/a'; run()"],
    ['src/c.ts', "import './b'"],
    ['src/d.ts', "import './c'"],
  ]))
  assert.deepEqual(graph.edges, [{ importer: 'src/b.ts', target: 'src/a.ts', kind: 'call' }])
  assert.deepEqual(graph.indirect?.map(e => [e.importer, e.via, e.depth]), [
    ['src/c.ts', 'src/b.ts', 2], ['src/d.ts', 'src/c.ts', 3],
  ])
})

test('Python, Java and Go resolve syntactic imports and ignore import-like comments', async () => {
  const changes = ['lib/session.py', 'src/org/Api.java', 'store/db.go'].map(filename => ({
    filename, additions: 1, deletions: 0, status: 'added',
  }))
  const graph = await analyze(changes, new Map([
    ['lib/session.py', 'def sign(): pass'], ['lib/main.py', 'from .session import sign as token'],
    ['lib/test_main.py', '# from .session import sign'],
    ['src/org/Api.java', 'package org;\nclass Api {}'], ['src/client/User.java', 'import org.Api; class User {}'],
    ['go.mod', 'module example.org/service\n'], ['store/db.go', 'package store\n'],
    ['main.go', 'package main\nimport "example.org/service/store"\n'],
  ]))
  assert.equal(graph.scanned, 7)
  assert.deepEqual(graph.edges.map(e => e.target), changes.map(c => c.filename))
})

test('verify requires changed code, distinguishes test hits, preserves uncertainty and checks both rename paths', async t => {
  const { dir, write, commit, git } = fixture(t)
  write('src/sign.ts', 'export const emailLogin = true\nexport const oldLogin = false\n')
  write('private.txt', 'untouched\n')
  commit()
  git('mv', 'private.txt', 'src/readme.txt')
  write('src/sign.ts', 'export const emailLogin = true\nexport const googleLogin = true\n')
  write('tests/sign.test.ts', 'const githubLogin = false\n')
  const snapshot = await local({}, dir)
  const brief = { requirements: ['Add Google login', 'Keep email login', 'Add GitHub login', 'Remove old login'],
    scope: ['src/**', 'tests/**'] }
  const result = runGuide(snapshot, 'verify', brief)
  assert.equal(result.verification.requirements[0]?.evidence[0]?.line, 2)
  assert.equal(result.verification.requirements[1]?.status, 'no evidence')
  assert.equal(result.verification.requirements[2]?.evidence[0]?.kind, 'test')
  assert.equal(result.verification.requirements[3]?.evidence[0]?.kind, 'removed')
  assert.ok(result.verification.requirements.every(r => r.status !== 'checks matched'))
  assert.equal(result.verification.drift[0]?.file, 'src/readme.txt')
  assert.throws(() => runGuide(snapshot, 'verify', {}), /original request/)
  assert.throws(() => runGuide(snapshot, 'verify', { requirements: ['x'], scope: ['!ignore'] }), /relative/)
  assert.ok(!JSON.stringify(result).includes('export const'))
})

test('explicit checks, conflicts, failed tests, stale evidence and history have distinct outcomes', async t => {
  const { dir, write, commit } = fixture(t)
  write('src/run.ts', 'export const old = true\n')
  commit()
  write('src/run.ts', 'export const enabled = true\n')
  const snapshot = await local({}, dir)
  const req = { text: 'Enable feature', paths: ['src/run.ts'], contains: ['enabled = true'], tests: ['feature test'] }
  const passed = { name: 'feature test', status: 'passed' as const, revision: snapshot.revision }
  const report = runGuide(snapshot, 'handoff', {
    requirements: [req], results: [passed], completed: ['Enabled'], decisions: ['Keep configuration'],
  })
  assert.deepEqual(report.blockers, [])
  assert.equal(report.verification.requirements[0]?.status, 'checks matched')
  const negative = runGuide(snapshot, 'ship', {
    requirements: [{ ...req, absent: ['enabled'] }], results: [{ ...passed, status: 'failed' }],
  })
  assert.equal(negative.verification.requirements[0]?.conflicts.length, 2)
  const previous = readHistory(JSON.parse(JSON.stringify(report)))
  write('src/run.ts', 'export const enabled = false\n')
  const resumed = runGuide(await local({}, dir), 'handoff', previous.task, previous)
  assert.deepEqual(resumed.since?.changed, ['src/run.ts'])
  assert.equal(resumed.verification.results[0]?.current, false)
  assert.ok(resumed.blockers.length)
  assert.match(markdown(resumed), /Keep configuration/)
  assert.throws(() => readHistory({ task: {} }), /Diffkite v1/)
})

test('a remaining named import of a removed export blocks readiness, a valid re-export does not', async t => {
  const { dir, write, commit } = fixture(t)
  write('auth.ts', 'export function login(){return false}\n')
  write('entry.ts', "import { login as start } from './auth'\nstart()")
  commit()
  write('auth.ts', 'export function googleLogin(){return true}\nconst login = 9')
  const guide = runGuide(await local({}, dir), 'handoff', { requirements: ['Keep login working', 'Add Google login'] })
  assert.deepEqual(guide.impact.brokenImports, [{ importer: 'entry.ts', target: 'auth.ts', name: 'login', line: 1 }])
  assert.equal(guide.verification.requirements[0]?.status, 'conflict')
  assert.equal(guide.verification.requirements[1]?.status, 'needs review')
  assert.match(markdown(guide), /still imports login/)
  write('auth.ts', "export {legacy as login} from './legacy'")
  assert.deepEqual((await local({}, dir)).report.impact.brokenImports, [])
})

test('plan can find callers before edits and preservation checks require both versions', async t => {
  const { dir, write, commit } = fixture(t)
  write('login.ts', 'export const emailLogin = true\n')
  write('consumer.ts', "import {emailLogin} from './login'\n")
  commit()
  const plan = runGuide(await local({}, dir), 'plan', { requirements: ['Keep email login'] })
  assert.deepEqual(plan.context.find(c => c.file === 'login.ts')?.callers, ['consumer.ts'])
  const req = { text: 'Keep email login', paths: ['login.ts'], preserve: ['emailLogin'], tests: ['email'] }
  write('login.ts', 'export const emailLogin = true\n// googleLogin\n')
  const updated = await local({}, dir)
  const checked = runGuide(updated, 'verify', {
    requirements: [req, { text: 'Add Google login', contains: ['googleLogin'], tests: ['email'] }],
    results: [{ name: 'email', status: 'passed', revision: updated.revision }],
  })
  assert.equal(checked.verification.requirements[0]?.status, 'checks matched')
  assert.equal(checked.verification.requirements[0]?.evidence[0]?.kind, 'retained')
  assert.notEqual(checked.verification.requirements[1]?.status, 'checks matched')
  write('login.ts', 'export const googleLogin = true\n')
  const removed = runGuide(await local({}, dir), 'verify', { requirements: [req] })
  assert.equal(removed.verification.requirements[0]?.status, 'conflict')
})
