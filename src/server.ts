import { readFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { createServer } from 'node:http'
import { join } from 'node:path'
import { once } from 'node:events'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { analyzeRequest, requestSchema } from './engine.ts'
import { markdown } from './guide.ts'
import { repository } from './local.ts'

export async function mcp() {
  repository()
  const server = new McpServer({ name: 'diffkite', version: '0.2.0' })
  server.registerTool('diffkite_analyze', {
    description: 'Read-only Diffkite review of the current Git repository. Choose a mode and pass task.requirements to check intent. Never runs tests or applies fixes.',
    inputSchema: requestSchema,
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  }, async input => {
    const result = await analyzeRequest(input)
    return { structuredContent: result, content: [{ type: 'text', text: markdown(result) }] }
  })
  await server.connect(new StdioServerTransport())
}

// Only the page served to this loopback origin may request a review. No file or command arguments.
export async function web(port = 0) {
  const secret = randomBytes(24).toString('hex')
  const html = readFileSync(join(import.meta.dirname, 'dashboard.html'), 'utf8').replaceAll('DIFFKITE_NONCE', secret)
  let origin = '', busy = false
  const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'nonce-" + secret +
      "'; script-src 'nonce-" + secret + "'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
    function send(status: number, value: unknown) {
      res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify(value))
    }
    if ('http://' + req.headers.host !== origin) return send(403, {})
    if (req.method === 'GET' && req.url === '/') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      res.end(html)
      return
    }
    if (req.method !== 'POST' || req.url !== '/analyze' || req.headers.origin !== origin ||
        req.headers['x-diffkite'] !== secret) return send(403, {})
    if (busy) return send(429, { error: 'A review is already running.' })
    busy = true
    try {
      let body = ''
      req.setEncoding('utf8')
      for await (const chunk of req) {
        body += chunk
        if (body.length > 65536) return send(413, { error: 'Use a shorter brief.' })
      }
      const { pr, ...input } = JSON.parse(body)
      if (pr !== undefined && typeof pr !== 'string') throw new Error()
      const result = await analyzeRequest(input, pr)
      send(200, { result, markdown: markdown(result) })
    } catch (error) {
      const message = error instanceof Error && /^(Run Diffkite|Expected https:|Supply the original|Unknown Git)/.test(error.message)
        ? error.message : 'Could not review this selection. Check the repository, brief, revision or PR access.'
      send(400, { error: message })
    } finally {
      busy = false
    }
  })
  server.listen(port, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  if (!address || typeof address === 'string') throw new Error('Could not start Diffkite.')
  origin = 'http://127.0.0.1:' + address.port
  return { server, origin }
}
