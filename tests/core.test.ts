import assert from 'node:assert/strict'
import test from 'node:test'
import { analyze } from '../src/impact.ts'
import type { Change, Report } from '../src/model.ts'
import { isTestPath, rank, sensitivePaths } from '../src/risk.ts'
import { render } from '../src/render.ts'
import { summarize } from '../src/summary.ts'
import { parsePull } from '../src/github.ts'

const file = (filename: string, additions = 1, deletions = 0): Change =>
  ({ filename, additions, deletions, status: 'modified' })
const report = (changes: Change[]): Report => ({
  url: 'https://github.com/org/project/pull/7', head: 'abc1234', base: 'deffed1',
  total: changes.length, lines: 1, files: rank(changes, [], []), warnings: [],
  impact: { scanned: 0, edges: [] },
})

test('ranks small sensitive changes ahead of bulk docs, styles, tests and dependency locks', () => {
  const { files } = report([
    file('README.md', 10000), file('app.test.ts', 8), file('App.css', 1200),
    file('package-lock.json', 45000), file('app.ts', 410, 90), file('authController.ts'),
    file('.github/workflows/test.yml'), file('db/migrations/12.sql'),
  ])
  assert.equal(files[0]!.filename, 'authController.ts')
  assert.deepEqual(files.map(f => f.tier), [
    'Read closely', 'Read closely', 'Read closely', 'Read closely', 'Skim', 'Skim',
    'Lower review priority', 'Lower review priority',
  ])
  assert.ok(files.every(f => f.reasons.length > 0))
  assert.deepEqual(rank([...files].reverse(), [], []), files)
})

test('yocto-queue #13 treats the root suite and tsd imports as zero-point test references', async () => {
  const changes = [file('index.js'), file('test.js', 2, 1)]
  const imports = "import Queue from './index.js'; const queue = new Queue()"
  const graph = await analyze(changes, new Map([
    ['index.js', 'export default class Queue {}'],
    ['test.js', imports], ['index.test-d.ts', imports],
  ]))
  const [source, suite] = rank(changes, [], graph.edges)
  assert.equal(source?.score, 35)
  assert.ok(source?.reasons.includes('2 test references (0 points)'))
  assert.equal(suite?.score, 30)
  for (const path of ['packages/foo/test.mjs', 'spec.ts', 'test-d/example.ts', 'queue.test-d.cts']) {
    assert.ok(isTestPath(path), path)
  }
  for (const path of ['index.d.ts', 'src/contest.js', 'test-data.ts', 'test.js.map']) {
    assert.ok(!isTestPath(path), path)
  }
})

test('regressions from Copilot changes in cron-reminder, jasper-ui, ngx-vest-forms and bQuery', () => {
  const score = (path: string, add = 1, del = 0) => report([file(path, add, del)]).files[0]!
  assert.equal(score('test/integration/edge.Dockerfile').tier, 'Read closely')
  assert.equal(score('test/integration/nginx.conf').tier, 'Skim')
  assert.equal(score('e2e/docker-compose.yaml').tier, 'Read closely')
  assert.equal(score('src/environments/environment.e2e.ts').score, 35)
  assert.equal(score('.github/copilot-instructions.md').tier, 'Read closely')
  assert.equal(score('projects/ngx-vest-forms/src/lib/tokens/debounce.token.ts').score, 35)
  assert.equal(score('packages/backend/src/shared/utils/session-token.ts').tier, 'Read closely')
  assert.equal(score('tests/router.test.ts', 0, 0).tier, 'Skim')
  assert.equal(score('tests/router.test.ts', 2, 3).tier, 'Skim')
})

test('base globs and built-in policy follow renames, including moves to docs', () => {
  const patterns = sensitivePaths('{"sensitivePaths":["finance/**","**/flags?.json"]}')
  const files = rank([
    { ...file('README.md'), previous_filename: 'finance/docs/readme.md', status: 'renamed' },
    { ...file('guide.md'), previous_filename: 'src/auth.ts', status: 'renamed' },
    file('.service/flags1.json'),
    { ...file('src/parser.ts'), status: 'removed' },
  ], patterns, [])
  assert.ok(files.every(f => f.tier === 'Read closely'))
  assert.equal(files[0]!.score, 95)
  assert.match(files[0]!.reasons.join(), /finance/)
  for (const config of ['{"paths":[]}', '{"sensitivePaths":["!exclude"]}', 'null', '{"sensitivePaths":[7]}']) {
    assert.throws(() => sensitivePaths(config))
  }
})

test('Tree-sitter resolves re-exports, indexes, TSX, dynamic imports, require and changed importers', async () => {
  const changes = [file('src/lib/index.ts'), file('src/entry.ts')]
  const graph = await analyze(changes, new Map([
    ['src/lib/index.ts', 'export const x = 1'],
    ['src/entry.ts', "export * from './lib'; export {x} from './lib/index.js'"],
    ['src/screen.tsx', "import {x} from './entry.js'; const component = <strong>{x}</strong>"],
    ['src/sub/y.js', "require('../lib'); import('../lib')"],
    ['cli.cjs', "import('./src/lib/index.js')"],
    ['fake.ts', "// require('./src/lib')\nconst text = \"import './src/entry'\"; import 'src/lib'"],
  ]))
  assert.equal(graph.scanned, 6)
  assert.deepEqual(graph.edges.map(e => [e.importer, e.target]), [
    ['src/entry.ts', 'src/lib/index.ts'], ['src/screen.tsx', 'src/entry.ts'],
    ['src/sub/y.js', 'src/lib/index.ts'], ['cli.cjs', 'src/lib/index.ts'],
  ])
  const files = rank(changes, [], graph.edges)
  assert.equal(files[0]!.score, 54)
  assert.equal(files[1]!.tier, 'Skim')
  const body = render({ ...report(changes), files, impact: graph })
  assert.match(body, /n0\["src\/entry.ts"\]:::changed/)
  assert.match(body, /n1\["src\/lib\/index.ts"\]:::changed/)
  assert.match(body, /n0 -\.->\|re-exports\| n1/)
  assert.match(body, /:::caller/)
})

test('a stale import to a removed or renamed path still points at the change', async () => {
  const graph = await analyze([
    { ...file('lib/new.ts'), previous_filename: 'lib/old.ts', status: 'renamed' },
    { ...file('remove.ts'), status: 'removed' },
  ], new Map([['index.ts', "import './lib/old'; import './remove'"]]))
  assert.deepEqual(graph.edges.map(e => e.target), ['lib/new.ts', 'remove.ts'])
})

test('large comments prioritize the highest scores and disclose omissions', () => {
  const changes = Array.from({ length: 3000 }, (_, i) => file('src/folder/' + i + '.ts'))
  const r = report([...changes, file('billing.ts'), file('README.md')])
  r.impact.edges = changes.map(f => ({ target: f.filename, importer: 'ordinary.ts', kind: 'import' }))
  const body = render(r)
  assert.ok(Buffer.byteLength(body) < 65_536)
  assert.match(body, /billing\.ts/)
  assert.match(body, /README\.md/)
  assert.match(body, /omitted for space/)
  assert.match(render(r, { runUrl: 'https://github.com/org/project/actions/runs/1' }), /Open the job summary/)
  const extended = render(r, { jobSummary: true })
  assert.match(extended, /folder\/2999\.ts/)
  assert.doesNotMatch(extended, /omitted for space/)
  assert.ok(Buffer.byteLength(extended) < 1_048_576)
  assert.ok(body.split(' --> n').length <= 15)
  assert.match(render(report([])), /No files to rank/)
})

test('file names cannot inject markdown, mentions, HTML or Mermaid statements', () => {
  const bad = 'bad|]</code><img src=x> @reviewer\nclick n1 "evil"\n```.ts'
  const body = render(report([file(bad)]))
  assert.doesNotMatch(body, /<img|@reviewer|\nclick|\|]/)
  assert.equal(body.split('```').length, 3)
  assert.match(body, /files#diff-[a-f0-9]{64}/)
  assert.throws(() => parsePull('https://host.test/acme/repo/pull/2'))
})

test('summary is opt-in, bounded, excludes patches and custom globs, and cannot change scores', async t => {
  const r = report([file('ledger.ts')])
  const privatePattern = 'ledger*'
  r.files = rank(r.files, sensitivePaths('{"sensitivePaths":["ledger*"]}'), [])
  Object.assign(r.files[0]!, { patch: 'NEVER SEND THIS' })
  const before = structuredClone(r.files)
  const requests: RequestInit[] = []
  t.mock.method(globalThis, 'fetch', async (_url: string, init: RequestInit) => {
    requests.push(init)
    return Response.json({ output: [{ type: 'message', content: [
      { type: 'output_text', text: 'Inspect ledger.ts <img> @demo' },
    ] }] })
  })
  await summarize(r, '', 'demo')
  assert.equal(requests.length, 0)
  await summarize(r, 'test-secret', 'demo')
  assert.equal(requests.length, 1)
  const body = String(requests[0]!.body)
  assert.ok(!body.includes(privatePattern))
  assert.doesNotMatch(body, /NEVER SEND|test-secret/)
  assert.equal(JSON.parse(body).store, false)
  assert.deepEqual(r.files, before)
  assert.match(render(r), /Inspect ledger\.ts/)
  assert.doesNotMatch(render(r), /<img>|@demo/)
})

test('a failed optional API call leaves the rules intact', async t => {
  const r = report([file('auth.ts')])
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 429 }))
  await summarize(r, 'secret', 'demo')
  assert.match(render(r), /Model summary unavailable/)
  assert.match(render(r), /auth\.ts/)
  assert.equal(r.summary, undefined)
})
