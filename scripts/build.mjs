import { build } from 'esbuild'
import { chmodSync, copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

mkdirSync('dist', { recursive: true })
const bundled = new Set()
for (const [entry, name] of [['action', 'index'], ['cli', 'cli']]) {
  const { metafile } = await build({
    metafile: true,
    entryPoints: ['src/' + entry + '.ts'], bundle: true, platform: 'node', target: 'node24',
    alias: { 'jsonc-parser': 'jsonc-parser/lib/esm/main.js' },
    format: 'esm', outfile: 'dist/' + name + '.mjs', minify: true,
    banner: { js: [
      "import {createRequire} from 'node:module'",
      "const require=createRequire(import.meta.url), __filename=import.meta.filename, __dirname=import.meta.dirname;",
    ].join('\n') },
    legalComments: 'eof',
  })
  for (const path of Object.keys(metafile.inputs)) {
    const pkg = path.match(/^(.*node_modules\/(?:@[^/]+\/)?[^/]+)/)
    if (pkg) bundled.add(pkg[1])
  }
}
chmodSync('dist/cli.mjs', 0o755)
copyFileSync('src/dashboard.html', 'dist/dashboard.html')
const root = 'node_modules/@vscode/tree-sitter-wasm/'
const parsers = ['tree-sitter.wasm', 'tree-sitter-typescript.wasm', 'tree-sitter-tsx.wasm', 'tree-sitter-javascript.wasm',
  'tree-sitter-python.wasm', 'tree-sitter-java.wasm', 'tree-sitter-go.wasm']
for (const file of parsers) {
  copyFileSync(root + 'wasm/' + file, 'dist/' + file)
  chmodSync('dist/' + file, 0o644)
}

const { packages } = JSON.parse(readFileSync('package-lock.json', 'utf8'))
const notices = []
for (const [path, pkg] of Object.entries(packages)) {
  if (!bundled.has(path)) continue
  const name = path.split('node_modules/').at(-1)
  const license = readdirSync(path).find(file => /^license(\.md|\.txt)?$/i.test(file))
  notices.push(name + ' ' + pkg.version + '\n\n' + readFileSync(path + '/' + license, 'utf8').replaceAll('\r\n', '\n').trimEnd())
}
writeFileSync('dist/NOTICES.txt', notices.join('\n\n---\n\n') + '\n')
copyFileSync('scripts/tree-sitter-licenses.txt', 'dist/LICENSE-tree-sitter.txt')

// skills add copies just the discovered directory, without the repository's dist/.
// Keep the same runtime as diffkite setup, with no dependency on a global install.
const skill = 'skills/diffkite'
mkdirSync(skill + '/runtime', { recursive: true })
for (const file of ['cli.mjs', 'dashboard.html', 'NOTICES.txt', 'LICENSE-tree-sitter.txt', ...parsers]) {
  copyFileSync('dist/' + file, skill + '/runtime/' + file)
}
copyFileSync('LICENSE', skill + '/LICENSE')
