import { existsSync } from 'node:fs'
const runtime = new URL('../runtime/cli.mjs', import.meta.url)
await import(existsSync(runtime) ? runtime : new URL('../../../dist/cli.mjs', import.meta.url))
