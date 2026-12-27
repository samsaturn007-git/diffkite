import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { zipSync } from 'fflate'

// Use npm's allowlist so neither archive contains development dependencies or local reports.
const [pkg] = JSON.parse(execFileSync(process.execPath, [process.env.npm_execpath, 'pack', '--json', '--ignore-scripts'], {
  encoding: 'utf8',
}))
const root = 'diffkite-' + pkg.version
const entries = {}
for (const file of pkg.files) {
  const mode = file.path === 'install.command' || file.path === 'dist/cli.mjs' ? 0o100755 : 0o100644
  entries[root + '/' + file.path] = [readFileSync(file.path), {
    os: 3, attrs: mode << 16, mtime: new Date(1980, 0, 1),
  }]
}
writeFileSync(root + '.zip', zipSync(entries, { level: 9 }))
console.log('Built ' + pkg.filename + ' and ' + root + '.zip')

// Stable asset names keep /releases/latest/download/... usable across versions.
mkdirSync('release', { recursive: true })
const assets = {
  'diffkite.tgz': pkg.filename,
  'diffkite.zip': root + '.zip',
  'diffkite-demo.mp4': 'docs/media/diffkite.mp4',
}
const sums = Object.entries(assets).map(([name, source]) => {
  const target = 'release/' + name
  copyFileSync(source, target)
  return createHash('sha256').update(readFileSync(target)).digest('hex') + '  ' + name
})
writeFileSync('release/SHA256SUMS.txt', sums.join('\n') + '\n')
console.log('Prepared GitHub assets and SHA256SUMS.txt in release/')
