import assert from 'node:assert/strict'
import test from 'node:test'
import { analyze } from '../src/impact.ts'
import type { Change } from '../src/model.ts'
import { rank, sensitivePaths } from '../src/risk.ts'

const filename = 'utils/session-token.const.ts'
const lifetime = 'export const TOKEN_TTL_MS = 86400000;'
const prefix = 'export const BEARER_PREFIX_LENGTH = 7;'
const both = lifetime + '\n' + prefix

// Reduced from mocker #202. Neither importer has to change in the PR.
const signer = `import { TOKEN_TTL_MS } from './session-token.const'
  export function createSessionToken(userId: string) {
    const payloadData = { userId, exp: Date.now() + TOKEN_TTL_MS }
    return signToken(payloadData)
  }`
const middleware = `import { BEARER_PREFIX_LENGTH } from '../utils/session-token.const'
  export const authMiddleware = (req: Request) => {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) return
    const token = authHeader.slice(BEARER_PREFIX_LENGTH)
    return verifySessionToken(token)
  }`
const consumers = { 'utils/session-token.ts': signer, 'middleware/authMiddleware.ts': middleware }

async function measure(source: string, users: Record<string, string>, before?: string, path = filename) {
  const file: Change = { filename: path, status: before ? 'modified' : 'added', additions: 2, deletions: before ? 1 : 0 }
  const sources = new Map(Object.entries(users))
  sources.set(path, source)
  const graph = await analyze([file], sources, before ? new Map([[path, before]]) : undefined)
  file.edit = graph.edits?.get(path)
  const ranked = rank([file], [], graph.edges)[0]!
  return { ranked, edges: graph.edges }
}

test('mocker #202 gives each policy constant a 65 floor and counts its value import once', async () => {
  for (const [source, path, code, reason] of [
    [lifetime, 'utils/session-token.ts', signer, /token expiration/i],
    [prefix, 'middleware/authMiddleware.ts', middleware, /Bearer header parsing/i],
  ] as const) {
    const { ranked, edges } = await measure(source, { [path]: code })
    assert.equal(ranked.score, 73)
    assert.equal(ranked.tier, 'Read closely')
    assert.match(ranked.reasons.join(), reason)
    assert.deepEqual(edges, [{ importer: path, target: filename, kind: 'import' }])
    assert.equal(rank([ranked], [], [])[0]!.score, 65)
  }
})

test('two policy uses share one floor and retain both production imports', async () => {
  const { ranked, edges } = await measure(both, consumers)
  assert.equal(ranked.score, 81)
  assert.match(ranked.reasons.join(), /token expiration and Bearer header parsing/i)
  assert.match(ranked.reasons.join(), /2 value imports/)
  assert.equal(edges.length, 2)
  const custom = sensitivePaths('{"sensitivePaths":["utils/**"]}')
  assert.equal(rank([ranked], custom, [])[0]!.score, 90)
  assert.equal((await measure(both + '\nverifyToken(token)', consumers)).ranked.score, 95)
})

test('only the changed initializer qualifies, including in a mixed configuration file', async () => {
  const before = both + '\nexport const DELAY = 3000;'
  const users = { ...consumers, 'utils/session-token.ts': signer +
    "\nimport { DELAY } from './session-token.const'; setTimeout(hideToast, DELAY)" }
  for (const [from, to, score, reason] of [
    ['86400000', '12 * 60 * 60 * 1000', 81, /token expiration/i],
    ['7;', '8;', 81, /Bearer header parsing/i],
    ['3000', '1000', 56, /Executable code/],
    ['7;', '7; // updated comment', 51, /Source code/],
    ['7;', ' 7;', 5, /Formatting only/],
  ] as const) {
    const { ranked } = await measure(before.replace(from, to), users, before)
    assert.equal(ranked.score, score, from)
    assert.match(ranked.reasons.join(), reason)
    assert.doesNotMatch(ranked.reasons.join(), /expiration and Bearer/)
  }
})

test('an ordinary UI timeout stays in Skim even with a session filename and a token-like name', async () => {
  const toast = { 'toast.ts': "import { UI_TIMEOUT_MS } from './config'; setTimeout(hideToast, UI_TIMEOUT_MS)" }
  const timeout = 'export const UI_TIMEOUT_MS = 3000'
  const ordinary = await measure(timeout, toast, undefined, 'config.ts')
  assert.equal(ordinary.ranked.score, 43)
  assert.equal(ordinary.ranked.tier, 'Skim')
  assert.equal(rank([ordinary.ranked], [], [])[0]!.score, 35)
  const ui = { 'utils/toast.ts': `import { TOKEN_TTL_MS } from './session-token.const'
    setTimeout(hideToast, TOKEN_TTL_MS)
    const hint = label.slice(TOKEN_TTL_MS)
    // exp: Date.now() + TOKEN_TTL_MS
    const example = 'authHeader.slice(TOKEN_TTL_MS)'` }
  assert.equal((await measure(lifetime, ui)).ranked.score, 43)
  const { ranked } = await measure(lifetime, ui, lifetime.replace('86400000', '3000'))
  assert.equal(ranked.score, 48)
  assert.equal(ranked.tier, 'Skim')
})

test('the value use survives renaming the file, export and import binding', async () => {
  const source = 'export const delay = 3600 as const'
  for (const use of [
    'const payload = { exp: Date.now() + (n * 1000) }',
    'jwt.sign(payload, key, { expiresIn: n })',
    'const h = req.headers.authorization; const token = h.substring(n)',
    'const token = req.headers.get("Authorization").slice(n)',
    'function extract(h) { if (!h.startsWith("Bearer ")) return; return h.slice(n) }',
  ]) {
    const code = "import { delay as n } from './defaults.js'; " + use
    assert.equal((await measure(source, { 'user.ts': code }, undefined, 'defaults.ts')).ranked.score, 73, use)
  }
})

test('test-only, type-only, unrelated or shadowed bindings cannot establish policy', async () => {
  assert.equal((await measure(lifetime, { 'utils/session-token.spec.ts': signer })).ranked.score, 35)
  assert.equal((await measure(lifetime, { 'utils/types.ts': signer.replace('import {', 'import type {') })).ranked.score, 35)
  for (const use of [
    'function make(n: number) { return { exp: Date.now() + n } }',
    'function make({n}) { return { exp: Date.now() + n } }',
    'function make() { const n = 4000; return { exp: Date.now() + n } }',
    'const payload = { exp: Date.now() + other }; setTimeout(hide, n)',
    'const config = { expiresIn: n }; setTimeout(hide, n)',
    'const header = req.headers.authorization; const label = title.slice(n)',
    'const header = req.headers.authorization; function trim(header) { return header.slice(n) }',
    'const header = req.headers.authorization; const label = header.slice(0, n)',
    'const payload = { exp: setTimeout(hide, n) }',
  ]) {
    const code = "import { TOKEN_TTL_MS as n } from './session-token.const'; " + use
    assert.equal((await measure(lifetime, { 'utils/user.ts': code })).ranked.score, 43, use)
  }
})

test('duplicate uses and reordered consumers preserve the floor and the existing importer count', async () => {
  const code = signer + "\nimport { BEARER_PREFIX_LENGTH } from './session-token.const';" +
    'const token = req.headers.authorization.slice(BEARER_PREFIX_LENGTH); const extra = {exp: Date.now() + TOKEN_TTL_MS}'
  const { ranked, edges } = await measure(both, { 'utils/user.ts': code })
  assert.equal(ranked.score, 73)
  assert.equal(edges.length, 1)
  assert.match(ranked.reasons.join(), /token expiration and Bearer header parsing/i)
  const reversed = Object.fromEntries(Object.entries(consumers).reverse())
  assert.deepEqual((await measure(both, reversed)).ranked, (await measure(both, consumers)).ranked)
})
