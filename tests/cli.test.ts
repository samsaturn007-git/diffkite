import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test, { type TestContext } from 'node:test'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { web } from '../src/server.ts'
import type { Guide } from '../src/guide.ts'

const cli = join(import.meta.dirname, '../dist/cli.mjs')
function workspace(t: TestContext) {
  const home = mkdtempSync(join(tmpdir(), 'diffkite home-'))
  const cwd = join(home, 'app')
  mkdirSync(cwd)
  t.after(() => rmSync(home, { recursive: true, force: true }))
  execFileSync('git', ['init', '-q'], { cwd })
  writeFileSync(join(cwd, 'auth.ts'), 'export function googleLogin(){return verifyToken("NEVER_PRINT")}\n')
  writeFileSync(join(cwd, 'auth.test.ts'), "import { googleLogin } from './auth'; googleLogin()")
  const env = { ...process.env, HOME: home, USERPROFILE: home }
  const run = (script: string, ...args: string[]) => {
    const result = spawnSync(process.execPath, [script, ...args], { env, cwd, encoding: 'utf8', timeout: 15000 })
    assert.equal(result.error, undefined)
    return result
  }
  return { home, cwd, run }
}

test('demo uses a disposable checkout, protects the caller and can keep a working sample', t => {
  const { home, cwd, run } = workspace(t)
  const temp = join(home, 'demo temp')
  mkdirSync(temp)
  const env = { ...process.env, TMPDIR: temp, TEMP: temp, TMP: temp, GIT_DIR: join(cwd, '.git'),
    GIT_WORK_TREE: cwd, GIT_INDEX_FILE: join(cwd, 'caller.index') }
  const demo = (...args: string[]) => execFileSync(process.execPath, [cli, 'demo', ...args], { env, cwd: home, encoding: 'utf8' })
  const output = demo()
  assert.match(output, /100 +src\/checkout\.ts +Read closely/)
  assert.match(output, /conflict +Keep pickup free/)
  assert.deepEqual(readdirSync(temp), [])
  const repo = demo('--path').trim()
  assert.ok(existsSync(join(repo, '.git')))
  const json = execFileSync(process.execPath, [cli, 'verify', '--task', '../brief.json', '--json'], { cwd: repo, encoding: 'utf8' })
  const guide: Guide = JSON.parse(json)
  assert.deepEqual(guide.files.map(f => f.score), [100, 40, 20, 5])
  assert.equal(guide.verification.requirements[1]?.status, 'conflict')
  assert.deepEqual(readdirSync(cwd).sort(), ['.git', 'auth.test.ts', 'auth.ts'])
  assert.equal(run(cli, 'demo', '--staged').status, 1)
  assert.equal(run(cli, 'review', '--path').status, 1)
})

test('the standalone skills.sh directory runs without the rest of the repository', t => {
  const { home, run } = workspace(t)
  const skill = join(home, '.agents/skills/diffkite')
  cpSync(join(import.meta.dirname, '../skills/diffkite'), skill, { recursive: true })
  const result = run(join(skill, 'scripts/diffkite.mjs'), 'review', '--json')
  assert.equal(result.status, 0, result.stderr)
  const report: Guide = JSON.parse(result.stdout)
  assert.equal(report.files[0]?.edit, 'auth-enforcement')
  assert.ok(report.impact.edges.some(edge => edge.importer === 'auth.test.ts' && edge.target === 'auth.ts'))

  // Compare every shipped file with the existing offline installer's output.
  const setup = run(cli, 'setup', '--agent', 'claude')
  assert.equal(setup.status, 0, setup.stderr)
  const other = join(home, '.claude/skills/diffkite')
  const files: Record<string, string> = JSON.parse(readFileSync(join(other, '.diffkite-install.json'), 'utf8'))
  for (const file of Object.keys(files)) {
    assert.ok(readFileSync(join(skill, file)).equals(readFileSync(join(other, file))), file)
  }
})

test('portable installer works offline, passes a handoff between agents and protects existing skills', t => {
  const { home, cwd, run } = workspace(t)
  const claude = join(home, '.claude/skills/diffkite'), codex = join(home, '.agents/skills/diffkite')
  for (let i = 0; i < 2; i++) {
    const install = run(cli, 'setup')
    assert.equal(install.status, 0, install.stderr)
  }
  for (const path of [claude, codex]) {
    assert.ok(existsSync(join(path, 'SKILL.md')))
    assert.ok(existsSync(join(path, 'runtime/tree-sitter.wasm')))
  }
  const output = join(home, 'handoff.json')
  const first = run(join(claude, 'scripts/diffkite.mjs'), 'handoff', '--intent', 'Add Google login',
    '--failed', 'denied session', '--decision', 'Reuse the provider', '--todo', 'Fix logout', '--save', output)
  assert.equal(first.status, 0, first.stderr)
  assert.doesNotMatch(readFileSync(output, 'utf8'), /NEVER_PRINT/)
  const next = run(join(codex, 'scripts/diffkite.mjs'), 'review', '--resume', output, '--json', '--check')
  assert.equal(next.status, 2, next.stderr)
  const report: Guide = JSON.parse(next.stdout)
  assert.equal(report.verification.results[0]?.status, 'failed')
  assert.equal(report.files[0]?.edit, 'auth-enforcement')
  assert.deepEqual(report.task.decisions, ['Reuse the provider'])
  assert.deepEqual(report.since?.changed, [])
  assert.deepEqual(report.testPlan[0]?.relatedTests, ['auth.test.ts'])
  assert.equal(report.impact.edges.find(edge => edge.importer === 'auth.test.ts')?.test, true)
  assert.equal(run(cli, 'review', '--save', output).status, 1)
  assert.equal(run(cli, 'setup', '--agent', 'claude', '--remove').status, 0)
  assert.ok(!existsSync(claude) && existsSync(codex))
  writeFileSync(join(codex, 'SKILL.md'), 'keep me')
  assert.equal(run(cli, 'setup').status, 1)
  assert.equal(run(cli, 'setup', '--remove').status, 1)
  assert.equal(readFileSync(join(codex, 'SKILL.md'), 'utf8'), 'keep me')
  assert.equal(run(cli, 'setup', '--project', '--agent', 'claude').status, 0)
  assert.ok(existsSync(join(cwd, '.claude/skills/diffkite/SKILL.md')))
})

test('packaged CLI validates the task, emits clean JSON and honors output and check status', t => {
  const { home, run } = workspace(t)
  const brief = join(home, 'task.json')
  writeFileSync(brief, JSON.stringify({ requirements: [{
    text: 'Add Google login', paths: ['auth.ts'], contains: ['googleLogin'], tests: ['login'],
  }] }))
  const checked = run(cli, 'verify', '--task', brief, '--passed', 'login', '--check', '--format', 'json')
  assert.equal(checked.status, 0, checked.stderr)
  assert.equal(JSON.parse(checked.stdout).verification.requirements[0].status, 'checks matched')
  const file = join(home, 'report.md')
  assert.equal(run(cli, 'ship', '--task', brief, '--output', file, '--check').status, 2)
  assert.match(readFileSync(file, 'utf8'), /No current passing/)
  assert.equal(run(cli, 'verify').status, 1)
  assert.equal(run(cli, 'review', '--unknown').status, 1)
  const hook = JSON.parse(run(cli, 'hook').stdout)
  assert.match(hook.systemMessage, /close review/)
  assert.equal(hook.decision, undefined)
  assert.ok(!JSON.stringify(hook).includes('NEVER_PRINT'))
})

test('resume restores local selections and excludes its own untracked handoff from the comparison', t => {
  const { run, cwd } = workspace(t)
  execFileSync('git', ['add', 'auth.ts'], { cwd })
  assert.equal(run(cli, 'handoff', '--staged', '--save', 'index.json').status, 0)
  const index = JSON.parse(run(cli, 'review', '--resume', 'index.json', '--json').stdout)
  assert.equal(index.scope, 'staged')
  assert.equal(index.total, 1)
  assert.deepEqual(index.since.added, [])
  assert.equal(run(cli, 'handoff', '--save', 'review.json').status, 0)
  const current = JSON.parse(run(cli, 'review', '--resume', 'review.json', '--json').stdout)
  assert.equal(current.revision, current.since.revision)
})

test('GitHub installer uses a pinned trusted checkout and refuses to replace an edited workflow', t => {
  const { run, cwd } = workspace(t)
  const workflow = join(cwd, '.github/workflows/diffkite.yml')
  const result = run(cli, 'github')
  assert.equal(result.status, 0, result.stderr)
  assert.ok(existsSync(join(cwd, '.github/actions/diffkite/dist/index.mjs')))
  assert.ok(!existsSync(join(cwd, '.github/actions/diffkite/dist/cli.mjs')))
  const contents = readFileSync(workflow, 'utf8')
  assert.match(contents, /uses: \.\/\.github\/actions\/diffkite/)
  assert.match(contents, /ref: \$\{\{ github.sha \}\}/)
  writeFileSync(workflow, 'user changes')
  assert.equal(run(cli, 'github').status, 1)
  assert.equal(readFileSync(workflow, 'utf8'), 'user changes')
})

test('MCP stdio advertises a read-only tool and returns the same evidence as the CLI', async t => {
  const { cwd } = workspace(t)
  const client = new Client({ name: 'diffkite-test', version: '1' })
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [cli, 'mcp'], cwd }))
  t.after(() => client.close())
  const tools = await client.listTools()
  assert.equal(tools.tools[0]?.annotations?.readOnlyHint, true)
  const result = await client.callTool({ name: 'diffkite_analyze',
    arguments: { mode: 'verify', task: { requirements: ['Add Google login'] } } })
  assert.ok(!result.isError, JSON.stringify(result.content))
  const data = result.structuredContent as Guide
  assert.equal(data.verification.requirements[0]?.evidence[0]?.file, 'auth.ts')
  assert.doesNotMatch(JSON.stringify(result), /NEVER_PRINT/)
})

test('dashboard restricts requests to its own origin and rejects file or command input', async t => {
  const { origin, server } = await web()
  t.after(() => { server.close() })
  const page = await fetch(origin)
  const secret = (await page.text()).match(/script nonce="(\w+)"/)?.[1]
  assert.ok(secret)
  const request = (from: string, body: unknown) => fetch(origin + '/analyze', {
    method: 'POST', headers: { 'X-Diffkite': secret, Origin: from }, body: JSON.stringify(body),
  })
  assert.equal((await request('https://example.com', {})).status, 403)
  assert.equal((await request(origin, { taskFile: '/etc/passwd' })).status, 400)
  assert.equal((await request(origin, { pr: 'https://example.com/org/project/pull/1' })).status, 400)
})

test('compact mode limits context while --save preserves the complete handoff', t => {
  const { home, cwd, run } = workspace(t)
  for (let i = 0; i < 16; i++) writeFileSync(join(cwd, 'note' + i + '.md'), 'note')
  const out = join(home, 'full.json')
  const view = run(cli, 'review', '--compact', '--save', out)
  assert.equal(view.status, 0, view.stderr)
  const short = JSON.parse(view.stdout)
  assert.equal(short.counts.files, 18)
  assert.equal(short.files.length, 12)
  assert.equal(JSON.parse(readFileSync(out, 'utf8')).files.length, 18)
})
