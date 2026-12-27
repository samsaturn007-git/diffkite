import test from 'node:test'
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { createSync } from 'tar'
import { marker } from '../src/render.ts'

test('packaged Action paginates, posts once, edits only its own comment and skips a stale head', async t => {
  const cwd = mkdtempSync(join(tmpdir(), 'diffkite-test-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const event = join(cwd, 'payload.json')
  const summary = join(cwd, 'summary.md')
  writeFileSync(event, JSON.stringify({ pull_request: { number: 7 } }))
  mkdirSync(join(cwd, 'repo'))
  writeFileSync(join(cwd, 'repo', 'prices.ts'), 'export const tax = 0.2')
  writeFileSync(join(cwd, 'repo', 'invoice.ts'), "import { tax } from './prices.js'")
  const archive = Buffer.concat([...createSync({ cwd, gzip: true }, ['repo'])])
  writeFileSync(join(cwd, 'repo', 'prices.ts'), 'export const tax=0.2')
  const previousArchive = Buffer.concat([...createSync({ cwd, gzip: true }, ['repo'])])
  const ancestor = '1'.repeat(40)
  const bot = { type: 'Bot', login: 'github-actions[bot]' }
  const writes: string[] = []
  let historyMissing = false
  let body = '', head = 'a'.repeat(40), stale = false, denied = false, broken = false
  const base = 'b'.repeat(40)
  const requests: string[] = []
  const root = '/repos/org/shop'
  const server = createServer(async (req, res) => {
    const url = new URL(req.url!, origin)
    const path = url.pathname.slice(root.length)
    requests.push(req.method + ' ' + req.url)
    res.setHeader('content-type', 'application/json')
    function send(data: unknown, status = 200) {
      res.writeHead(status)
      res.end(JSON.stringify(data))
    }
    function nextPage() {
      url.searchParams.set('page', '2')
      res.setHeader('link', '<' + url.href + '>; rel="next"')
    }
    if (path === '/pulls/7') {
      return send({ html_url: 'https://github.com/org/shop/pull/7', head: { sha: head },
        base: { sha: base }, changed_files: broken ? 4 : 2, additions: 21, deletions: 1 })
    }
    if (path === '/contents/.diffkite.json' && historyMissing && !broken) return send({}, 404)
    if (path === '/contents/.diffkite.json' || path === '/contents/.airisk.json') {
      const config = broken ? 'invalid' : '{"sensitivePaths":["prices.ts"]}'
      return send({ size: config.length, encoding: 'base64', content: Buffer.from(config).toString('base64') })
    }
    if (path === '/pulls/7/files') {
      if (url.searchParams.has('page')) {
        return send([{ filename: 'README.md', additions: 20, deletions: 1, status: 'modified' }])
      }
      nextPage()
      return send([{ filename: 'prices.ts', additions: 1, deletions: 0, status: 'modified', patch: 'PRIVATE PATCH' }])
    }
    if (path === '/compare/' + base + '...' + head) {
      if (historyMissing) return send({}, 404)
      return send({ merge_base_commit: { sha: ancestor } })
    }
    if (path === '/tarball/' + ancestor) {
      res.setHeader('content-type', 'application/gzip')
      return res.end(previousArchive)
    }
    if (path === '/tarball/' + head) {
      if (broken) return send({}, 503)
      res.setHeader('content-type', 'application/gzip')
      return res.end(archive)
    }
    if (path === '/issues/7/comments' && req.method === 'GET') {
      if (url.searchParams.has('page')) {
        if (stale) head = 'f'.repeat(40)
        return send(body ? [{ user: bot, id: 42, body }] : [])
      }
      nextPage()
      return send([{ user: { type: 'User', login: 'human' }, body: marker, id: 10 },
        { user: { type: 'Bot', login: 'another[bot]' }, body: marker, id: 11 }])
    }
    if (req.method === 'POST' || req.method === 'PATCH') {
      if (denied) return send({ message: 'Forbidden' }, 403)
      writes.push(req.method + ' ' + path)
      let payload = ''
      for await (const chunk of req) payload += chunk
      body = JSON.parse(payload).body
      return send({ id: 42, user: bot, body })
    }
    send({ message: 'Unexpected request' }, 500)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const address = server.address()
  assert.ok(address && typeof address === 'object')
  const origin = 'http://127.0.0.1:' + address.port
  async function run() {
    writeFileSync(summary, '')
    return promisify(execFile)(process.execPath, [join(import.meta.dirname, '../dist/index.mjs')], {
      cwd, timeout: 15_000,
      env: { GITHUB_EVENT_PATH: event, GITHUB_API_URL: origin, GITHUB_REPOSITORY: 'org/shop',
        'INPUT_GITHUB-TOKEN': 'fake', GITHUB_STEP_SUMMARY: summary },
    })
  }

  await run()
  assert.deepEqual(writes, ['POST /issues/7/comments'])
  assert.ok(requests.includes('GET ' + root + '/contents/.diffkite.json?ref=' + base))
  assert.match(body, /Sensitive path \(prices.ts\)/)
  assert.match(body, /1 value import/)
  assert.match(body, /Formatting only/)
  assert.match(body, /\*\*90\*\*/)
  assert.ok(requests.includes('GET ' + root + '/tarball/' + ancestor))
  assert.match(body, /invoice\.ts/)
  assert.match(body, /README\.md/)
  assert.doesNotMatch(body, /PRIVATE PATCH|fake|unavailable/)
  assert.equal(readFileSync(summary, 'utf8'), body)

  head = 'c'.repeat(40)
  await run()
  assert.match(body, /ccccccc/)
  await run()
  assert.deepEqual(writes, ['POST /issues/7/comments', 'PATCH /issues/comments/42'])

  head = 'd'.repeat(40)
  stale = true
  assert.match((await run()).stdout, /Skipping stale/)
  stale = false
  historyMissing = denied = true
  await run()
  assert.ok(requests.includes('GET ' + root + '/contents/.airisk.json?ref=' + base))
  assert.match(readFileSync(summary, 'utf8'), /Sensitive path \(prices.ts\)/)
  assert.match(readFileSync(summary, 'utf8'), /Syntax comparison unavailable/)
  assert.match(readFileSync(summary, 'utf8'), /1 value import/)
  broken = true
  assert.match((await run()).stdout, /No permission to comment/)
  const fallback = readFileSync(summary, 'utf8')
  assert.match(fallback, /Only built-in rules/)
  assert.match(fallback, /Import map unavailable/)
  assert.match(fallback, /2 of 4 files/)
  assert.equal(writes.length, 2)
})
