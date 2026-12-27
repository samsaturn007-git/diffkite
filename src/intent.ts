import { diffLines } from 'diff'
import { z } from 'zod'
import { isTestPath, sensitivePaths } from './risk.ts'
import type { Snapshot } from './local.ts'

const note = z.string().trim().min(1).max(2000)
const notes = z.array(note).max(100).default([])
const requirement = z.object({
  text: note, paths: notes, contains: notes, absent: notes, preserve: notes, tests: notes,
}).strict()
export const taskSchema = z.object({
  requirements: z.array(z.union([note, requirement])).max(100).default([]),
  scope: notes, completed: notes, decisions: notes, outstanding: notes, risks: notes,
  conventions: notes, procedures: notes, mistakes: notes,
  results: z.array(z.object({
    name: note, status: z.enum(['passed', 'failed', 'skipped']), revision: note.optional(), note: note.optional(),
  }).strict()).max(200).default([]),
}).strict()
export type Task = z.output<typeof taskSchema>
export type Input = z.input<typeof taskSchema>
export function task(input: unknown): Task {
  const parsed = taskSchema.safeParse(input)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]!
    throw new Error('Invalid task at ' + (issue.path.join('.') || 'root') + '. ' + issue.message)
  }
  return parsed.data
}

const ignore = new Set(('add adds added adding the for users user with and then allow into must should provide ' +
  'keep existing works working when that this implement make from build change changes update support create ' +
  'use are can without preserve return const export let function remove fix using code files file test tests').split(' '))
function terms(text: string) {
  return new Set(text.replace(/GitHub|GitLab|JavaScript|TypeScript/g, s => s[0] + s.slice(1).toLowerCase())
    .replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().match(/[\p{L}\p{N}]{3,}/gu)
    ?.filter(w => !ignore.has(w)))
}
const patterns = (paths: string[]) => sensitivePaths(JSON.stringify({ sensitivePaths: paths }))

type Evidence = { file: string; line: number; kind: 'implementation' | 'test' | 'removed' | 'retained' | 'context' }
type Entry = { file: string; text: string; added: number[]; removed: number[]; previous: string }
function differences({ report, before, after }: Snapshot) {
  const entries: Entry[] = []
  const incomplete: string[] = []
  for (const change of report.files) {
    const file = change.filename, previous = change.previous_filename
    const left = change.status === 'added' ? '' : before.get(previous ?? file)
    const right = change.status === 'removed' ? '' : after.get(file)
    if (left === undefined || right === undefined) {
      incomplete.push(file)
      continue
    }
    if (change.edit === 'formatting') continue
    const delta = diffLines(left, right, { maxEditLength: 2500, timeout: 60 })
    if (!delta) {
      incomplete.push(file)
      continue
    }
    const added: number[] = [], removed: number[] = []
    let old = 1, next = 1
    for (const part of delta) {
      if (part.added || part.removed) {
        for (let i = 0; i < part.count; i++) (part.added ? added : removed).push((part.added ? next : old) + i)
      }
      if (!part.added) old += part.count
      if (!part.removed) next += part.count
    }
    entries.push({ file, text: right, added, removed, previous: left })
  }
  return { entries, incomplete }
}

function matches(text: string, keys: Set<string>) {
  if (!keys.size) return false
  const words = terms(text)
  let hits = 0
  for (const word of keys) if (words.has(word)) hits++
  return hits >= Math.min(keys.size, Math.max(2, Math.ceil(keys.size / 2)))
}

export function verify(snapshot: Snapshot, input: Task) {
  const { entries, incomplete } = input.requirements.length ? differences(snapshot) : { entries: [], incomplete: [] }
  const results = input.results.map(r => ({ ...r, current: r.revision === snapshot.revision }))
  const relevant = new Set<string>()
  const requirements = input.requirements.map((item, index) => {
    const req = typeof item === 'string' ? requirement.parse({ text: item }) : item
    const filters = patterns(req.paths)
    const keys = terms(req.text)
    const evidence: Evidence[] = [], missing: string[] = [], conflicts: string[] = []
    const found = new Set<string>(), removedLiterals = new Set<string>()
    const retained = new Set<string>()
    for (const issue of snapshot.report.impact.brokenImports ?? []) {
      if (filters.length && !filters.some(p => p.match(issue.target))) continue
      // A stale import is always a release concern. Tie it to a requirement only
      // when that requirement asks to keep the affected interface working.
      const preserve = /\b(?:keep|preserve|retain|maintain|existing|still|continue)\b/i.test(req.text)
      const symbol = terms(issue.name)
      const mentions = symbol.size > 0 && [...symbol].every(word => keys.has(word))
      if ((preserve && mentions) || req.preserve.some(literal => literal.includes(issue.name))) {
        conflicts.push(issue.importer + ':' + issue.line + ' still imports removed export ' + issue.name)
      }
    }
    const candidates = entries.filter(entry => !filters.length || filters.some(p => p.match(entry.file)))
    for (const pattern of filters) {
      if (!candidates.some(e => pattern.match(e.file))) missing.push('No comparable change for ' + pattern.pattern)
    }
    for (const entry of candidates) {
      const { file, text, added, removed, previous } = entry
      const test = isTestPath(file)
      const lines = text.split('\n'), prior = previous.split('\n')
      const context = /\.(?:md|rst|adoc|txt)$/i.test(file)
      const executable = (line: string) => !context && !/^\s*(?:\/\/|\/\*|\*|#|<!--|--)/.test(line)
      const record = (line: number, kind: Evidence['kind']) => {
        relevant.add(file)
        if (evidence.length < 20 && !evidence.some(e => e.file === file && e.kind === kind && e.line === line)) {
          evidence.push({ file, line, kind })
        }
      }
      for (const literal of req.absent) {
        if (!test && removed.some(n => executable(prior[n - 1]!) && prior[n - 1]!.includes(literal))) removedLiterals.add(literal)
        if (text.includes(literal)) conflicts.push('Still present in ' + file + ' — ' + literal)
      }
      for (const literal of req.contains) {
        const line = added.find(n => executable(lines[n - 1]!) && lines[n - 1]!.includes(literal))
        if (line && !test) {
          found.add(literal)
          record(line, 'implementation')
        }
      }
      for (const literal of req.preserve) {
        if (test || !prior.some(line => executable(line) && line.includes(literal))) continue
        const line = lines.findIndex(text => executable(text) && text.includes(literal))
        if (line >= 0) {
          retained.add(literal)
          record(line + 1, 'retained')
        } else conflicts.push('Previously present in ' + file + ' and now missing — ' + literal)
      }
      const hit = added.find(n => matches(lines[n - 1]!, keys))
      if (hit) record(hit, test ? 'test' : executable(lines[hit - 1]!) ? 'implementation' : 'context')
      const removedHit = removed.find(n => matches(prior[n - 1]!, keys) ||
        req.absent.some(literal => prior[n - 1]!.includes(literal)))
      if (removedHit) record(removedHit, 'removed')
      if (filters.length) relevant.add(file)
    }
    for (const literal of req.contains) {
      if (!found.has(literal)) missing.push('No added implementation line containing ' + literal)
    }
    for (const name of req.tests) {
      const result = results.findLast(r => r.name === name && r.current)
      if (result?.status === 'failed') conflicts.push('Reported failure — ' + name)
      else if (result?.status !== 'passed') missing.push('Need a current passing result for ' + name)
    }
    const implementation = evidence.some(e => e.kind === 'implementation')
    if (!implementation && !req.absent.length && !req.preserve.length) missing.push('No matching added implementation line')
    for (const literal of req.preserve) {
      if (!retained.has(literal)) missing.push('No retained implementation found for ' + literal)
    }
    for (const literal of req.absent) {
      if (!removedLiterals.has(literal)) missing.push('No matching implementation removal for ' + literal)
    }
    if (!req.tests.length) missing.push('Behavior needs a targeted test or manual check')
    if (!req.contains.length && !req.absent.length && !req.preserve.length) missing.push('Confirm that the matching lines meet the request')
    const status = conflicts.length ? 'conflict' : !missing.length ? 'checks matched' :
      evidence.length ? 'needs review' : 'no evidence'
    return { id: index + 1, text: req.text, status, evidence, missing, conflicts }
  })
  const scope = patterns(input.scope)
  const drift = snapshot.report.files.flatMap(file => {
    const paths = [file.filename, ...(file.previous_filename ? [file.previous_filename] : [])]
    const outside = scope.length && paths.some(path => !scope.some(p => p.match(path)))
    if (outside) return [{ file: file.filename, reason: 'Outside declared scope' }]
    if (!scope.length && requirements.length && !relevant.has(file.filename) && file.score >= 65) {
      return [{ file: file.filename, reason: 'High priority change without a requirement match. Confirm scope.' }]
    }
    return []
  })
  return { requirements, results, drift, incomplete }
}

export function contextFiles(snapshot: Snapshot, input: Task) {
  if (!input.requirements.length && !input.scope.length) return []
  const keys = input.requirements.map(r => terms(typeof r === 'string' ? r : r.text))
  const scope = [...patterns(input.scope), ...input.requirements.flatMap(r => typeof r === 'string' ? [] : patterns(r.paths))]
  const files = []
  for (const [file, content] of snapshot.after) {
    let score = scope.some(p => p.match(file)) ? 5 : 0
    if (keys.some(set => matches(file, set))) score += 4
    const line = keys.length ? content.split('\n').findIndex(text => keys.some(set => matches(text, set))) + 1 : 0
    if (line) score += 2
    if (score) files.push({ file, line: line || undefined, score,
      callers: snapshot.report.impact.callers?.get(file)?.slice(0, 5).map(e => e.importer) ?? [] })
  }
  return files.sort((a, b) => b.score - a.score || a.file.localeCompare(b.file)).slice(0, 10)
}
