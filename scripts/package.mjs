import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { zipSync } from 'fflate'

// Use npm's allowlist so neither archive contains development dependencies or local reports.
const [pkg] = JSON.parse(execFileSync(process.execPath, [process.env.npm_execpath, 'pack', '--json', '--ignore-scripts'], {
  encoding: 'utf8',
}))
const root = 'diffkite-' + pkg.version
const entries = {}
for (const file of pkg.files) {
  const mode = file.path === 'install.command' || file.path === 'dist/cli.mjs' ? 0o100755 : 0o100644
  entries[root + '/' + file.path] = [readFileSync(file.path), { os: 3, attrs: mode << 16 }]
}
writeFileSync(root + '.zip', zipSync(entries, { level: 9 }))
console.log('Built ' + pkg.filename + ' and ' + root + '.zip')
