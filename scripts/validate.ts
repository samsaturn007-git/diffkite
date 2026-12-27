import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { inspect, parsePull } from '../src/github.ts'
import type { Edit } from '../src/model.ts'
import { render } from '../src/render.ts'
import { isTestPath } from '../src/risk.ts'
import cases from '../tests/prs.json' with { type: 'json' }
import previous from '../tests/caller-scores.json' with { type: 'json' }
import guardChanges from '../tests/guard-score-changes.json' with { type: 'json' }
import filenameChanges from '../tests/filename-score-changes.json' with { type: 'json' }

// Restore the last run from the caller scores and the subsequent per-file changes.
const baseline: Record<string, Record<string, number>> = structuredClone(previous)
for (const delta of [guardChanges, filenameChanges]) {
  for (const [head, scores] of Object.entries(delta)) Object.assign(baseline[head]!, scores)
}
// The last published scoring run also added the token-lifetime floor.
baseline['63a805f819132aa64dbf7c707a8deb85fe9b8ea7']!['packages/backend/src/shared/utils/session-token.const.ts'] = 81
const summary = [
  '| PR | Files | Read closely | Skim | Lower review priority | Lower | Higher | Same |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
]
const details: string[] = []

let changedTiers = 0, oldMax = 0, newMax = 0
const examples = new Map<string, string>()
const totals = new Array<number>(10).fill(0)
function row(label: string, counts: number[]) {
  const [files, c1, c2, s1, s2, p1, p2, lower, higher, same] = counts
  summary.push(`| ${label} | ${files} | ${c1} → ${c2} | ${s1} → ${s2} | ${p1} → ${p2} | ${lower} | ${higher} | ${same} |`)
}

for (const sample of cases) {
  const pull = parsePull(sample.url)
  const report = await inspect(pull, process.env.GITHUB_TOKEN)
  const { files, impact } = report
  assert.equal(report.head, sample.head, 'PR head changed since sampling')
  assert.equal(files.length, sample.files)
  assert.equal(report.lines, sample.lines)
  assert.ok(files.every(f => f.score >= 0 && f.score <= 100 && f.reasons.length))
  assert.ok(impact.scanned > 0 && impact.edges.length > 0)
  const old = baseline[sample.head]!
  assert.deepEqual(Object.keys(old).sort(), files.map(f => f.filename).sort())
  const unavailable = files.filter(f => f.edit === 'unknown' && f.status !== 'renamed').length
  assert.equal(unavailable, sample.unparsed ?? 0, 'Unexpected syntax coverage for ' + sample.url)
  assert.deepEqual(report.warnings.filter(w => !w.includes('per-file line counts') &&
    !w.startsWith('Could not compare syntax')), [])
  const comment = render(report)
  assert.ok(Buffer.byteLength(comment) < 65_536)
  if (pull.repo === 'bQuery') {
    const target = 'src/security/index.ts'
    assert.equal(old[target], 5)
    assert.equal(files.find(f => f.filename === target)?.score, 5)
    assert.deepEqual(impact.edges.filter(e => e.target === target).map(e => e.kind).sort(),
      ['call', 'call', 're-export', 're-export'])
    examples.set('bquery', comment)
  }
  if (pull.repo === 'instant-paste') examples.set('instant-paste', comment)

  const changes = files.map(f => ({ ...f, before: old[f.filename]!, delta: f.score - old[f.filename]! }))
  function checkFile(path: string, edit: Edit, score: number, kinds: string[]) {
    const file = changes.find(f => f.filename === path)
    assert.equal(file?.edit, edit, path)
    assert.equal(file?.score, score, path)
    const edges = impact.edges.filter(e => e.target === path)
    assert.deepEqual(edges.map(e => isTestPath(e.importer) ? 'test' : e.kind).sort(), kinds, path)
  }
  if (pull.repo === 'jasper-ui') {
    const debug = 'src/app/service/debug.service.ts'
    assert.equal(old[debug], 73)
    checkFile(debug, 'auth-guard', 73, ['import', 'test'])
    checkFile('src/main.ts', 'interceptor-registration', 80, [])
    for (const name of ['auth', 'csrf', 'rate-limit']) {
      const path = 'src/app/http/' + name + '.interceptor.ts'
      assert.equal(old[path], 73)
      checkFile(path, 'interceptor-registration', 73, name === 'auth' ? ['import', 'test', 'test'] : ['import', 'test'])
      assert.deepEqual(impact.edges.filter(e => e.target === path && !isTestPath(e.importer)).map(e => e.importer),
        ['src/main.ts'])
    }
  }
  if (pull.repo === 'mocker') {
    const constants = 'packages/backend/src/shared/utils/session-token.const.ts'
    assert.equal(old[constants], 81)
    checkFile(constants, 'auth-constants', 81, ['import', 'import'])
    assert.deepEqual(impact.edges.filter(e => e.target === constants).map(e => e.importer).sort(), [
      'packages/backend/src/shared/middleware/authMiddleware.ts',
      'packages/backend/src/shared/utils/session-token.ts',
    ])
    checkFile('packages/backend/src/auth/auth.const.ts', 'logic', 43, ['import'])
    checkFile('packages/backend/src/auth/auth.controller.ts', 'auth-enforcement', 95, ['import', 'test'])
    checkFile('packages/backend/src/shared/utils/session-token.ts', 'auth-enforcement', 100,
      ['call', 'call', 'test', 'test'])
    examples.set('mocker', comment)
  }
  if (pull.repo === 'Fakturace') {
    checkFile('src/routes/clients.ts', 'auth-enforcement', 88, ['import'])
    checkFile('client/src/contexts/AuthContext.tsx', 'auth-state', 80, ['read', 'read', 'write', 'write', 'write'])
    examples.set('fakturace', comment)
  }
  oldMax += changes.filter(f => f.before === 100).length
  newMax += changes.filter(f => f.score === 100).length
  changedTiers += changes.filter(f => [25, 65].some(n => (f.before >= n) !== (f.score >= n))).length
  const counts = [files.length]
  for (const [min, max] of [[65, 100], [25, 64], [0, 24]] as const) {
    for (const key of ['before', 'score'] as const) {
      counts.push(changes.filter(f => f[key] >= min && f[key] <= max).length)
    }
  }
  for (const sign of [-1, 1, 0]) counts.push(changes.filter(f => Math.sign(f.delta) === sign).length)
  const label = pull.owner + '/' + pull.repo + ' #' + pull.pull_number
  row('[' + label + '](' + sample.url + ')', counts)
  counts.forEach((count, i) => { totals[i] = totals[i]! + count })

  const changed = changes.filter(f => f.delta).sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))
  details.push('## ' + label, '', 'Head `' + sample.head.slice(0, 7) + '` · ' + changed.length +
    (changed.length === 1 ? ' score changed · ' : ' scores changed · ') + impact.scanned +
    ' sources scanned · ' + impact.edges.length + ' direct dependencies', '')
  for (const warning of report.warnings) details.push('> ' + warning, '')
  if (changed.length) details.push('| File | Before | After | Change | New reasons |', '| --- | ---: | ---: | ---: | --- |')
  for (const file of changed) {
    console.log(label, file.filename, file.before, '→', file.score)
    const change = file.delta > 0 ? '+' + file.delta : String(file.delta)
    const name = file.filename.replace(/[|`\r\n]/g, '_')
    details.push(`| \`${name}\` | ${file.before} | ${file.score} | ${change} | ${file.reasons.join(' · ')} |`)
  }
  details.push('')
}

row('**Total**', totals)
assert.equal(oldMax, 1)
console.log(summary.join('\n'))
const outcome = (changedTiers === 1 ? '1 file changed tiers.' : (changedTiers || 'No') + ' files changed tiers.') +
  (oldMax === newMax ? ' Both runs had ' + newMax + ' file' + (newMax === 1 ? '' : 's') + ' scoring 100.' :
    ' Files scoring 100 went from ' + oldMax + ' to ' + newMax + '.')
console.log(outcome)
if (process.argv.includes('--write')) {
  const report = ['# Dependency resolution across ten pull requests', '',
    'The [previous run](score-changes.md) supplies the baseline. This comparison includes TypeScript path aliases ' +
    'and Python, Java and Go imports. Indirect dependencies do not contribute points. ' +
    'Each arrow shows file counts before and after. Lower, higher and same count individual scores.',
    '', ...summary, '', outcome, '',
    'Every changed score appears below. See [validation](validation.md) for the isolated tests and [scoring](scoring.md) for the rules.',
    '', ...details]
  writeFileSync('docs/dependency-score-changes.md', report.join('\n').trimEnd() + '\n')
  for (const [name, body] of examples) writeFileSync('examples/' + name + '.md', body + '\n')
}
