import { createHash } from 'node:crypto'
import { tiers, type Ranked, type Report } from './model.ts'
import { isTestPath } from './risk.ts'

export const marker = '<!-- diffkite:review-guide:v1 -->'

// Keep filenames and model text inert inside GitHub Markdown, including table cells.
function plain(value: string) {
  return value.replace(/[\p{Cc}\p{Cf}]/gu, ' ')
    .replace(/[&<>|\\@#!*_[\]~\x60]/gu, c => '&#' + c.codePointAt(0) + ';')
}

function row(file: Ranked, url: string) {
  const hash = createHash('sha256').update(file.filename).digest('hex')
  const path = plain(file.filename)
  const name = '[<code>' + path + '</code>](' + url + '/files#diff-' + hash + ')'
  const status = file.status === 'modified' ? '' : ' ' + plain(file.status)
  const delta = file.additions + file.deletions ? '+' + file.additions + ' −' + file.deletions : '—'
  return '| **' + file.score + '** | ' + name + status + ' | ' + delta + ' | ' +
    file.reasons.map(plain).join(' · ') + ' |'
}

function table(rows: string[]) {
  return ['| Risk | File | Lines | Why |', '| ---: | :--- | ---: | :--- |', ...rows].join('\n')
}

function details(title: string, body: string) {
  return '<details>\n<summary>' + title + '</summary>\n\n' + body + '\n\n</details>'
}

function diagram({ files, impact }: Report): string {
  const changed = new Map(files.map(file => [file.filename, file]))
  const nodes = new Map<string, string>()
  const links: string[] = []
  const byTarget = Map.groupBy(impact.edges, edge => edge.target)
  for (const edges of byTarget.values()) {
    edges.sort((a, b) => Number(isTestPath(a.importer)) - Number(isTestPath(b.importer)))
  }
  const arrows = {
    call: ' -->|calls| ', write: ' -->|writes| ', read: ' -->|reads| ',
    import: ' --> ', 're-export': ' -.->|re-exports| ', type: ' -.->|types| ',
  }
  const targets = files.filter(file => byTarget.has(file.filename))
  // Show several high-priority targets before filling the diagram with more callers.
  function node(path: string) {
    if (!nodes.has(path)) nodes.set(path, 'n' + nodes.size)
    return nodes.get(path)!
  }
  for (let depth = 0; depth < 4; depth++) {
    for (const file of targets) {
      const edge = byTarget.get(file.filename)![depth]
      if (!edge || links.length >= 14) continue
      const extra = Number(!nodes.has(edge.target)) + Number(!nodes.has(edge.importer))
      if (nodes.size + extra > 12) continue
      const arrow = isTestPath(edge.importer) ? ' -.->|test| ' : arrows[edge.kind]
      links.push('  ' + node(edge.importer) + arrow + node(edge.target))
    }
  }
  if (!links.length) {
    for (const file of files.slice(0, 6)) node(file.filename)
  }
  if (!nodes.size) return ''
  const lines = ['### Change map', '']
  if (links.length) {
    lines.push('Arrows point to the changed file. Dotted arrows show tests, re-exports or type references. Dashed boxes are unchanged.', '')
  } else {
    lines.push(!impact.scanned ? 'Showing changed files only. No supported sources were scanned.' :
      'No direct imports into these changes were found in the scanned sources.', '')
  }
  lines.push('```mermaid', 'flowchart LR')
  const labels = new Set<string>()
  for (const [path, id] of nodes) {
    const file = changed.get(path)
    const label = path.replace(/[^\p{L}\p{N}./_ -]/gu, '_')
    let short = label.length <= 42 ? label : '...' + label.slice(-39)
    if (labels.has(short)) short += ' (' + id + ')'
    labels.add(short)
    const style = file ? (file.tier === tiers[0] ? 'close' : 'changed') : 'caller'
    lines.push('  ' + id + '["' + short + '"]:::' + style)
  }
  lines.push(...links,
    '  classDef close fill:#FFE8D5,stroke:#B64113,color:#70290D,stroke-width:2px',
    '  classDef changed fill:#DBEAFE,stroke:#2563EB,color:#15396F',
    '  classDef caller fill:#F1F5F9,stroke:#64748B,color:#334155,stroke-dasharray:4 3',
    '```', '')
  const count = links.length ? links.length + ' of ' + impact.edges.length + ' direct imports'
    : nodes.size + ' of ' + files.length + ' files'
  lines.push('_Showing ' + count + ' · ' + impact.scanned + ' source files scanned · orange marks Read closely._')
  return lines.join('\n')
}

export function render(report: Report, options: { jobSummary?: boolean; runUrl?: string } = {}) {
  const { files, total, head, warnings, summary, url } = report
  const groups = tiers.map(tier => files.filter(file => file.tier === tier))
  const counts = groups.map((group, i) => '**' + group.length + '** ' + tiers[i]!.toLowerCase())
  const parts = [
    marker, '## Diffkite · Review guide',
    '[' + total + ' changed ' + (total === 1 ? 'file' : 'files') + '](' + url + '/files) · ' +
      counts.join(' · ') + ' · `' + head.slice(0, 7) + '`',
    ...warnings.map(text => '> **Note**  ' + plain(text)),
  ]
  for (const issue of report.impact.brokenImports?.slice(0, 3) ?? []) {
    const message = issue.importer + ':' + issue.line + ' still imports ' + issue.name + ' from ' + issue.target
    parts.push('> **Check removed export**  ' + plain(message.slice(0, 300)))
  }
  if (summary) parts.push('**Model summary**  ' + plain(summary.slice(0, 600)))
  if (!files.length) parts.push('No files to rank.')
  // Leave room for the map, headings and warnings below GitHub's comment limit.
  // Reserve space for all three groups, passing unused space to the next one.
  let budget = options.jobSummary ? 930_000 : 50_000
  const first = groups.findIndex(group => group.length > 0)
  const more = options.runUrl ? '[Open the job summary](' + options.runUrl + ')' : '[View all files](' + url + '/files)'
  for (const [i, group] of groups.entries()) {
    const rows: string[] = []
    const reserve = groups.slice(i + 1).filter(other => other.length).length * 3500
    for (const file of group) {
      const line = row(file, url)
      const size = Buffer.byteLength(line) + 1
      if (budget - size < reserve) break
      budget -= size
      rows.push(line)
    }
    const hidden = group.length - rows.length
    const note = hidden ? '\n\n_' + hidden + ' more omitted for space. ' + more + '._' : ''
    const heading = tiers[i] + ' · ' + group.length
    if (i === first) {
      if (rows.length) parts.push('### ' + heading, table(rows.slice(0, 6)))
      if (rows.length > 6) parts.push(details('Show ' + (rows.length - 6) + ' more in ' + tiers[i], table(rows.slice(6))))
      if (hidden) parts.push(note.trim())
      if (files.length) parts.push(diagram(report))
    } else if (group.length) {
      parts.push(details(heading, (rows.length ? table(rows) : '') + note))
    }
  }
  parts.push('_Scores guide review order on a 0–100 scale. Even low-scoring changes can introduce bugs._')
  return parts.join('\n\n')
}
