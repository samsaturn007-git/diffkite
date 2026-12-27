// Keep the original standalone command available alongside `diffkite demo --path`.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('../dist/cli.mjs', import.meta.url))
execFileSync(process.execPath, [cli, 'demo', '--path'], { stdio: 'inherit' })
