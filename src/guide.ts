import { createHash } from 'node:crypto'
import { z } from 'zod'
import { contextFiles, task, verify, type Task } from './intent.ts'
import type { Snapshot } from './local.ts'
import { isTestPath } from './risk.ts'
import type { Ranked } from './model.ts'

export const modes = ['review', 'plan', 'verify', 'impact', 'test', 'fix', 'explain', 'ship', 'handoff'] as const
export type Mode = typeof modes[number]

const history = z.object({
  schemaVersion: z.literal(1), revision: z.string(), task: z.unknown(),
  url: z.string().optional(),
  selection: z.object({
    staged: z.boolean().optional(), unstaged: z.boolean().optional(), tracked: z.boolean().optional(),
    base: z.string().min(1).max(256).optional(), head: z.string().min(1).max(256).optional(),
  }).strict().optional(),
  files: z.array(z.object({ filename: z.string(), score: z.number(), fingerprint: z.string() })),
})
export function readHistory(value: unknown) {
  const result = history.safeParse(value)
  if (!result.success) throw new Error('Expected a Diffkite v1 JSON report. Save one with --save FILE.')
  return { ...result.data, task: task(result.data.task) }
}
type History = ReturnType<typeof readHistory>

const checks: [RegExp, string, string][] = [
  [/migration|database|schema|\.sql/i, 'Stored data',
    'Apply the change to an empty fixture and one with existing records. Check that old records survive and rehearse recovery.'],
  [/payment|billing|checkout/i, 'Payments',
    'Retry a failed payment and submit the same request twice in a sandbox. Confirm there is one charge and an accurate receipt.'],
  [/auth|session|token|signing|security|permission|access|credential|interceptor|login/i, 'Access control',
    'Check a valid session, an expired session and a user without permission. Only the valid, authorized request should succeed.'],
  [/dependencies|build script|deployment|container|review policy|agent instructions/i, 'Build and automation',
    'Inspect permissions and scripts. In an isolated clean checkout, check the build and a failure path without live credentials.'],
  [/style|\.tsx|\.jsx|\.vue|\.html/i, 'User interface',
    'Check keyboard navigation, narrow screens and empty or error states. Confirm the existing flow still works.'],
  [/\.md\b|documentation/i, 'Documentation',
    'Follow the revised instructions in a clean project and check paths and expected output.'],
]

function group(file: Ranked): [string, string] {
  if (file.status === 'removed' || file.status === 'renamed') {
    return ['Moved or deleted files', 'Check every old import and public entry point. Verify a clean build resolves the new paths.']
  }
  if (isTestPath(file.filename)) return ['Tests', 'Run the changed tests. Confirm they fail when the expected behavior is reversed.']
  const signal = [file.filename, ...file.reasons].join(' ')
  const match = checks.find(([pattern]) => pattern.test(signal))
  return match ? [match[1], match[2]] : ['Behavior', 'Exercise the changed entry point with typical, empty and invalid input. Compare existing callers with the previous version.']
}

function testPlan(snapshot: Snapshot) {
  const groups = Map.groupBy(snapshot.report.files, file => group(file)[0])
  return [...groups].map(([area, files]) => {
    const names = new Set(files.map(f => f.filename))
    const tests = new Set(files.filter(f => isTestPath(f.filename) && f.status !== 'removed').map(f => f.filename))
    for (const edge of snapshot.report.impact.edges) {
      if (names.has(edge.target) && isTestPath(edge.importer)) tests.add(edge.importer)
    }
    return { area, check: group(files[0]!)[1], files: [...names], relatedTests: [...tests] }
  })
}

export function guide(snapshot: Snapshot, mode: Mode, input: Task, previous?: History) {
  const { report, scope, revision } = snapshot
  const { impact, ...metadata } = report
  const files = report.files.map(file => ({
    ...file, fingerprint: createHash('sha256').update(JSON.stringify(file)).update('\0')
      .update(snapshot.after.get(file.filename) ?? '').digest('hex'),
  }))
  const verification = verify(snapshot, input)
  const plan = testPlan(snapshot)
  const context = contextFiles(snapshot, input)
  const high = files.filter(f => f.score >= 65)
  const old = new Map(previous?.files.map(f => [f.filename, f]))
  const active = new Set(files.map(f => f.filename))
  const since = previous && {
    revision: previous.revision,
    added: files.filter(f => !old.has(f.filename)).map(f => f.filename),
    changed: files.filter(f => old.has(f.filename) && old.get(f.filename)?.fingerprint !== f.fingerprint).map(f => f.filename),
    noLongerInDiff: [...old.keys()].filter(path => !active.has(path)),
  }
  const top = files[0]
  const overview = top ? report.total + ' changed ' + (report.total === 1 ? 'file' : 'files') + '. ' +
    high.length + (high.length === 1 ? ' needs' : ' need') + ' close review. Start with ' + top.filename + ' (' + top.reasons.join(', ') + ').' :
    'No changes in this selection.'
  const latest = new Map(verification.results.filter(r => r.current).map(r => [r.name, r]))
  const failed = [...latest.values()].filter(r => r.status === 'failed')
  const gaps = verification.requirements.filter(r => r.status !== 'checks matched')
  const broken = (impact.brokenImports ?? []).map(e =>
    e.importer + ':' + e.line + ' still imports ' + e.name + ' from ' + e.target + ' after its export was removed.')
  const blockers = [
    ...broken,
    ...(!files.length ? ['No changes to assess'] : []),
    ...(!verification.requirements.length ? ['No original requirements supplied'] : []),
    ...gaps.map(r => 'Requirement ' + r.id + ' — ' + r.status),
    ...failed.map(r => 'Failed check — ' + r.name),
    ...(![...latest.values()].some(r => r.status === 'passed') ? ['No current passing test result supplied'] : []),
    ...(verification.drift.length ? ['Confirm unexpected changes'] : []),
    ...(verification.incomplete.length || report.warnings.length ? ['Review incomplete analysis'] : []),
    ...input.outstanding, ...input.risks,
  ]
  const nextSteps = [
    ...broken.map(message => 'Check compatibility. ' + message),
    ...failed.map(r => 'Reproduce the reported failure in ' + r.name + ' and propose a minimal correction.'),
    ...input.outstanding,
    ...gaps.map(r => 'Check requirement ' + r.id + ' — ' + r.text + '. ' + [...r.conflicts, ...r.missing].join('. ')),
    ...verification.drift.map(d => 'Confirm scope before retaining or reverting ' + d.file + '.'),
    ...plan.map(p => 'Review ' + p.files.slice(0, 3).join(', ') + '. ' + p.check),
  ]
  const acceptance = input.requirements.map(req => {
    const text = typeof req === 'string' ? req : req.text
    const cases = typeof req === 'string' ? [] : req.tests
    return { text, cases: cases.length ? cases : [
      'Demonstrate the expected outcome with a representative input.',
      'Check the error or cancellation path and confirm existing behavior still works.',
    ] }
  })
  const checklist = [
    'Confirm every requirement with code and behavior evidence.',
    'Resolve failures, review sensitive changes and agree on scope.',
    'Run the relevant checks on the final revision and record their outcomes.',
    'Confirm recovery steps and get human release approval.',
  ]
  return {
    schemaVersion: 1 as const, mode, scope, selection: snapshot.selection, revision, ...metadata, overview, files,
    impact: {
      scanned: impact.scanned,
      edges: impact.edges.map(edge => ({ ...edge, test: isTestPath(edge.importer) })),
      indirect: impact.indirect ?? [], brokenImports: impact.brokenImports ?? [],
    },
    task: input, verification, context, testPlan: plan, acceptance, blockers, checklist, nextSteps, since,
    assessment: blockers.length ? 'Checks outstanding' : 'Recorded checks matched. Human review required.',
  }
}
export type Guide = ReturnType<typeof guide>

// The compact view limits the agent's initial context. Persist the complete guide for handoffs.
export function compact(g: Guide) {
  const { impact, verification } = g
  const focus = g.files.slice(0, 12)
  const paths = new Set(focus.map(f => f.filename))
  return {
    mode: g.mode, revision: g.revision, scope: g.scope, overview: g.overview,
    warnings: g.warnings, assessment: g.assessment, blockers: g.blockers.slice(0, 12),
    context: g.context, files: focus.map(({ filename, status, score, reasons }) => ({ filename, status, score, reasons })),
    direct: impact.edges.filter(e => paths.has(e.target)).slice(0, 20),
    brokenImports: impact.brokenImports.slice(0, 10),
    counts: { files: g.total, direct: impact.edges.length, indirect: impact.indirect.length,
      brokenImports: impact.brokenImports.length, incomplete: verification.incomplete.length,
      requirements: verification.requirements.length, drift: verification.drift.length, blockers: g.blockers.length },
    requirements: verification.requirements.slice(0, 10).map(r => ({ ...r, evidence: r.evidence.slice(0, 3) })),
    drift: verification.drift.slice(0, 10),
    tests: g.testPlan.map(p => ({ area: p.area, check: p.check, relatedTests: p.relatedTests.slice(0, 3) })),
    note: 'Partial view. Omit --compact to see the full report, test history, handoff notes and indirect dependencies.',
  }
}

// No repository text is interpreted as HTML, a terminal escape sequence or a Markdown link.
const plain = (value: string) => value.replace(/[\p{Cc}\p{Cf}]/gu, ' ')
  .replace(/([\\\x60*_{}\[\]<>|#~!])/gu, '\\$1')
export function markdown(g: Guide) {
  const mode = g.mode, full = mode === 'handoff'
  const parts = ['# Diffkite · ' + mode, plain(g.overview), plain(g.scope) + ' · ' + g.base.slice(0, 10) +
    ' → ' + g.head.slice(0, 10) + ' · snapshot ' + g.revision.slice(0, 12)]
  const section = (heading: string, rows: string[], check = false) => {
    if (rows.length) parts.push('## ' + heading, rows.map(row => (check ? '- [ ] ' : '- ') + plain(row)).join('\n'))
  }
  section('Scan notes', g.warnings)
  if (!full && mode !== 'ship') section('Potential broken imports', g.impact.brokenImports.map(e =>
    e.importer + ':' + e.line + ' imports ' + e.name + ' from ' + e.target + ' after its export was removed.'))
  if (g.since) section('Since the previous review', [
    'New in this diff — ' + (g.since.added.join(', ') || 'none'),
    'Updated — ' + (g.since.changed.join(', ') || 'none'),
    'No longer in this diff — ' + (g.since.noLongerInDiff.join(', ') || 'none'),
  ])
  if (mode === 'plan' || mode === 'verify' || full) {
    section('Relevant files to inspect', g.context.map(c => c.file + (c.line ? ':' + c.line : '') +
      (c.callers.length ? ' · imported by ' + c.callers.join(', ') : '')))
  }
  if (mode === 'ship' || full) {
    parts.push('## Readiness', g.assessment)
    section('Open checks', g.blockers)
    section('Before release', g.checklist, true)
  }
  if (mode !== 'impact') {
    section('Requirements', g.verification.requirements.map(r =>
      r.id + '. ' + r.text + (mode === 'plan' ? '' : ' — ' + r.status +
        (r.evidence.length ? '. ' + r.evidence.map(e => e.kind + ' ' + e.file + ':' + e.line).join(', ') : '') +
        '. ' + [...r.conflicts, ...r.missing].join('. '))))
    section('Scope to confirm', g.verification.drift.map(d => d.file + ' — ' + d.reason))
    section('No comparable text', g.verification.incomplete)
    section('Reported test results', g.verification.results.map(r =>
      r.name + ' — ' + r.status + (r.current ? '' : ' (different or unknown snapshot)') + (r.note ? ' · ' + r.note : '')))
    if (g.verification.requirements.length || full) parts.push('Text matches are leads. Diffkite did not run tests or confirm behavior.')
  }
  if (full || ['review', 'impact', 'explain'].includes(mode)) {
    section('Review order', g.files.map(f => f.score + ' · ' + f.tier + ' · ' +
      (f.previous_filename ? f.previous_filename + ' → ' : '') + f.filename +
      ' (' + (f.untracked ? 'untracked' : f.status) + ', +' + f.additions + ' −' + f.deletions + ') — ' + f.reasons.join(' · ')))
    section('Direct dependencies', g.impact.edges.map(e =>
      e.importer + ' → ' + e.target + ' (' + (e.test ? 'test' : e.kind) + ')'))
    section('Indirect dependencies', g.impact.indirect.map(e => e.importer + ' → ' + e.via +
      (e.depth > 2 ? ' … ' : ' → ') + e.target))
    if (mode === 'impact' && !g.impact.edges.length) parts.push('No direct imports found in ' + g.impact.scanned + ' scanned sources.')
  }
  if (full || ['plan', 'review', 'explain', 'test', 'ship'].includes(mode)) {
    section('Test plan', g.testPlan.map(p => p.area + ' — ' + p.files.slice(0, 4).join(', ') +
      '. ' + p.check + (p.relatedTests.length ? ' Related tests — ' + p.relatedTests.join(', ') : '')), true)
    if (mode === 'test' || mode === 'plan') {
      section('Acceptance cases', g.acceptance.map(r => r.text + ' — ' + r.cases.join(' · ')), true)
    }
  }
  if (full || mode === 'fix' || mode === 'plan' || g.since) {
    section('Reported completed work', g.task.completed)
    section('Decisions', g.task.decisions)
    section('Outstanding work', g.task.outstanding)
    section('Known risks', g.task.risks)
    section('Project conventions', g.task.conventions)
    section('Test procedures', g.task.procedures)
    section('Recurring mistakes', g.task.mistakes)
    if (mode === 'fix') parts.push('Propose the smallest correction. Apply only authorized changes, then repeat the checks.')
    if (mode !== 'review') section('Next steps for the agent', g.nextSteps, true)
  }
  return parts.join('\n\n')
}
