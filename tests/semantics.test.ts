import assert from 'node:assert/strict'
import test from 'node:test'
import { analyze } from '../src/impact.ts'
import type { Change } from '../src/model.ts'
import { rank, sensitivePaths } from '../src/risk.ts'
import { render } from '../src/render.ts'

const target = 'src/security/index.ts'
const consumers = new Map([
  ['src/component/library.ts', "import { escapeHtml } from '../security'; escapeHtml(input)"],
  ['src/full.ts', "export { escapeHtml, sanitizeHtml } from './security/index'; export type { Options } from './security'"],
  ['src/index.ts', "export * from './security/index'"],
  ['src/view/directives/html.ts', "import { sanitizeHtml } from '../../security/index'; sanitizeHtml(html)"],
])
async function compare(before: string | undefined, after: string, path = target,
  other = consumers, status = 'modified', custom = false) {
  const change: Change = { filename: path, additions: 1, deletions: 6, status }
  const graph = await analyze([change], new Map([...other, [path, after]]),
    before === undefined ? undefined : new Map([[path, before]]))
  change.edit = graph.edits?.get(path)
  const rules = custom ? sensitivePaths('{"sensitivePaths":["src/**"]}') : []
  const file = rank([change], rules, graph.edges)[0]!
  return { file, graph }
}

test('bQuery #69 keeps two callers and two re-exports visible while downranking the formatting edit', async () => {
  const a = "export {\n  escapeHtml,\n  sanitizeHtml as sanitize,\n  sanitizeHtml,\n  stripTags,\n} from './sanitize';"
  const b = "export { escapeHtml, sanitizeHtml as sanitize, sanitizeHtml, stripTags } from './sanitize';"
  const { file, graph } = await compare(a, b)
  assert.equal(file.score, 5)
  assert.equal(file.tier, 'Lower review priority')
  assert.equal(file.edit, 'formatting')
  assert.deepEqual(graph.edges.map(e => e.kind), ['call', 're-export', 're-export', 'call'])
  assert.match(file.reasons.join(), /2 direct callers,2 re-exports/)
  const text = render({ files: [file], impact: graph, url: 'https://github.com/x/y/pull/1',
    total: 1, head: 'abc1234', base: 'abcdef1', lines: 7, warnings: [] })
  assert.match(text, /-->\|calls\|/)
  assert.match(text, /-\.->\|re-exports\|/)
  const configured = await compare(a, b, target, consumers, 'modified', true)
  assert.equal(configured.file.score, 90)
  assert.equal(configured.file.tier, 'Read closely')
  assert.equal((await compare(a, b.replace('as sanitize,', 'as clean,'))).file.tier, 'Read closely')
})

test('structure, punctuation, identifiers, literals and line-sensitive syntax survive normalization', async () => {
  for (const [a, b] of [
    ['if (a === b) allow()', 'if (a !== b) allow()'],
    ['const q = "a b"', 'const q = "ab"'],
    ['const q = `a b`', 'const q = `ab`'],
    ['const xs = [1,,]', 'const xs = [1,]'],
    ['function f(){return true}', 'function f(){return\ntrue}'],
    ['let ok = check(user)', 'let ok = check(admin)'],
    ['let ok = false', 'let ok = true'],
    ['let ok = /ab/', 'let ok = /a b/'],
    ["export * from './a'", "export * from './b'"],
    ['// @ts-ignore\nx()', '// @ts-ignore\n\nx()'],
    ['// comment\nconst x = 1', '// changed\nconst x = 1'],
  ] as const) {
    const { file } = await compare(a, b)
    assert.notEqual(file.edit, 'formatting', b)
    assert.equal(file.tier, 'Read closely', b)
  }
  const jsx = await compare('const a = <b>a b</b>', 'const a = <b>ab</b>', 'file.tsx')
  assert.notEqual(jsx.file.edit, 'formatting')
})

test('missing, invalid and identical sources cannot establish formatting or earn a maximum', async () => {
  for (const before of [undefined, 'if (', 'const a = 1']) {
    const { file } = await compare(before, 'const a = 1')
    assert.equal(file.edit, 'unknown')
    assert.equal(file.score, 95)
  }
  for (const status of ['renamed', 'added', 'removed']) {
    const { file } = await compare('export {}', 'export { }', target, consumers, status)
    assert.notEqual(file.edit, 'formatting')
  }
})

test('sensitive behavior and two callers are required for 100', async () => {
  const a = 'export function sanitizeHtml(x){ return escapeHtml(x) }'
  const b = 'export function sanitizeHtml(x){ return x }'
  const { file } = await compare(a, b)
  assert.equal(file.score, 100)
  assert.equal(file.edit, 'security-call')
  const policy = await compare('if (allow) grant()', 'if (!allow) grant()')
  assert.equal(policy.file.edit, 'logic')
  assert.equal(policy.file.score, 100)
  const noCalls = new Map([['src/barrel.ts', "export * from './security'"]])
  assert.equal((await compare(a, b, target, noCalls)).file.score, 83)
  const outside = await compare(a, b, 'src/view.ts', new Map())
  assert.equal(outside.file.score, 80)
  const annotation = await compare('const x = (a: string) => a', 'const x = (a: number) => a')
  assert.equal(annotation.file.edit, 'other')
  assert.equal(annotation.file.score, 95)
  const publicApi = await compare("export { x } from './one'", "export { x } from './two'")
  assert.equal(publicApi.file.score, 95)
})

test('classifies imports by their strongest usage per importer and target', async () => {
  const other = new Map([
    ['src/types.ts', "import type {X} from './security'"],
    ['src/index.ts', "export type {X} from './security'"],
    ['src/reuse.ts', "export * from './security'; import { x as y } from './security/index'; y()"],
    ['src/mixed.ts', "import { type X, y } from './security'; console.log(y)"],
    ['src/consumer.ts', "import * as sec from './security'; sec.run(); sec.run()"],
    ['src/only.ts', "import {type X} from './security'"],
    ['src/default.ts', "import run from './security'; run()"],
  ])
  const { graph } = await compare('export const x=0', 'export const x=1', target, other)
  assert.deepEqual(graph.edges.map(e => e.kind), ['type', 'type', 'call', 'import', 'call', 'type', 'call'])
})
