#!/usr/bin/env node
import { parseArgs } from 'node:util'
import { readFileSync, statSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { runGuide, snapshot } from './engine.ts'
import { compact, markdown, modes, readHistory, type Mode } from './guide.ts'
import { task } from './intent.ts'
import { setup, setupGitHub } from './setup.ts'
import { mcp, web } from './server.ts'
import { demo } from './demo.ts'

const help = `Diffkite · Review changes and check what an agent delivered

  diffkite demo [--path]    Review a sample checkout, or keep it and print its path
  diffkite setup [--agent both|claude|codex] [--project] [--remove]
  diffkite [review|plan|verify|impact|test|fix|explain|ship|handoff] [options]
  diffkite web [--port N]     Open a local dashboard at the printed URL
  diffkite mcp                Serve the current repository over stdio
  diffkite hook               Emit a non-blocking Stop hook JSON message
  diffkite github             Install a local GitHub Action and workflow

Selection defaults to staged, unstaged and non-ignored new files vs HEAD
  --staged | --unstaged     Review the index or just unstaged work
  --tracked                 Exclude untracked files
  --base REF [--head REF]   Compare from the merge base to local work or a commit
  --pr URL                  Read a GitHub pull request (optional GITHUB_TOKEN)

Brief and recorded evidence
  --intent TEXT             One requirement per flag, or use --intent-file FILE
  --task FILE               JSON requirements, scope, decisions and test results
  --memory FILE             Reuse project conventions, procedures and mistakes
  --scope GLOB              Allowed paths, repeat for alternatives
  --done TEXT --decision TEXT --todo TEXT --risk TEXT   Repeat for each note
  --passed NAME --failed NAME   Record user-reported tests for this snapshot
  --resume FILE             Restore the brief and compare a saved JSON handoff
  --since FILE              Compare a previous JSON report without its brief

Output
  --json | --format json|markdown    Default is Markdown
  --compact                 Show a short JSON view for agents. --save stays complete
  --output FILE             Write selected format to a new file
  --save FILE               Also save a reusable JSON report
  --check                   Exit 2 for outstanding checks (1 for errors)

Examples
  diffkite plan --intent "Add Google login"
  diffkite verify --intent "Add Google login" --intent "Keep email login working"
  diffkite handoff --task brief.json --save ../handoff.json
  diffkite review --resume ../handoff.json

Analysis never runs project tests, applies fixes or approves a release.`

const flag = { type: 'boolean' } as const
const str = { type: 'string' } as const
const multi = { type: 'string', multiple: true } as const

function read(file: string) {
  const stat = statSync(file)
  if (!stat.isFile() || stat.size > 16 * 1024 * 1024) throw new Error('Expected a file smaller than 16 MiB.')
  return readFileSync(file, 'utf8')
}
function json(file: string) {
  try { return JSON.parse(read(file)) } catch { throw new Error('Cannot read JSON from ' + file) }
}

async function main() {
  const { values: v, positionals: [command = 'review', ...rest] } = parseArgs({
    allowPositionals: true, options: {
      help: { ...flag, short: 'h' }, version: { ...flag, short: 'v' }, json: flag, format: str, check: flag, compact: flag, path: flag,
      output: { ...str, short: 'o' }, save: str, since: str, resume: str, project: flag, agent: str, remove: flag,
      staged: flag, unstaged: flag, tracked: flag, base: str, head: str, pr: str, port: str,
      intent: multi, 'intent-file': str, task: str, scope: multi, memory: str, decision: multi,
      done: multi, todo: multi, risk: multi, passed: multi, failed: multi,
    },
  })
  if (v.version) return console.log('0.2.0')
  if (v.help || command === 'help') return console.log(help)
  if (rest.length && !['plan', 'verify', 'handoff'].includes(command)) throw new Error('Unexpected arguments. Try diffkite --help.')
  if (command === 'demo') {
    if (Object.keys(v).some(name => name !== 'path')) throw new Error('Use diffkite demo or diffkite demo --path.')
    return console.log(await demo(Boolean(v.path)))
  }
  if (v.path) throw new Error('Use --path only with diffkite demo.')
  if (command === 'setup') return console.log(setup(v.agent, v.project, v.remove))
  if (command === 'github') return console.log(setupGitHub())
  if (command === 'mcp') return mcp()
  if (command === 'web') {
    const port = Number(v.port ?? 0)
    if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Invalid port.')
    const { origin } = await web(port)
    return console.log('Diffkite dashboard at ' + origin + ' · Ctrl+C to stop')
  }
  if (command === 'hook') {
    try {
      const { report } = await snapshot({})
      const top = report.files.filter(f => f.score >= 65)
      const broken = report.impact.brokenImports?.length ?? 0
      console.log(JSON.stringify(top.length || broken ? { systemMessage: 'Diffkite · ' + top.length +
        ' for close review, ' + broken + ' possible broken imports. Run diffkite review for details.' } : {}))
    } catch { console.log(JSON.stringify({ systemMessage: 'Diffkite could not review the current working tree.' })) }
    return
  }
  if (!modes.includes(command as Mode)) throw new Error('Unknown mode. Try diffkite --help.')
  if (v.format && !['markdown', 'json'].includes(v.format)) throw new Error('Choose markdown or json.')
  if (v.resume && (v.since || v.task)) throw new Error('Use --resume alone or use --since with a new task.')
  if (v.save && v.output && resolve(v.save) === resolve(v.output)) throw new Error('Use distinct output files.')
  const prior = v.resume ?? v.since
  const previous = prior ? readHistory(json(prior)) : undefined
  const brief = task(v.resume ? previous!.task : v.task ? json(v.task) : {})
  if (v.memory) {
    const memory = task(json(v.memory))
    for (const key of ['conventions', 'procedures', 'mistakes', 'decisions'] as const) brief[key].push(...memory[key])
  }
  if (rest.length) brief.requirements.push(rest.join(' '))
  brief.requirements.push(...v.intent ?? [])
  if (v['intent-file']) brief.requirements.push(...read(v['intent-file']).split(/\r?\n/)
    .map(line => line.replace(/^\s*(?:[-*]|\d+\.)\s+/, '').trim()).filter(Boolean))
  brief.scope.push(...v.scope ?? [])
  brief.completed.push(...v.done ?? [])
  brief.outstanding.push(...v.todo ?? [])
  brief.risks.push(...v.risk ?? [])
  brief.decisions.push(...v.decision ?? [])
  let selection = { staged: v.staged, unstaged: v.unstaged, tracked: v.tracked, base: v.base, head: v.head }
  if (v.resume && v.pr === undefined && Object.values(selection).every(value => value === undefined)) {
    if (previous?.url) throw new Error('Resuming a GitHub review requires an explicit --pr URL.')
    selection = { ...selection, ...previous?.selection }
  }
  const view = await snapshot(selection, v.pr, prior)
  for (const status of ['passed', 'failed'] as const) {
    for (const name of v[status] ?? []) brief.results.push({ name, status, revision: view.revision })
  }
  const result = runGuide(view, command as Mode, brief, previous)
  const output = v.compact ? JSON.stringify(compact(result)) :
    v.json || v.format === 'json' ? JSON.stringify(result, null, 2) : markdown(result)
  const write = (file: string, content: string) => writeFileSync(file, content + '\n', { flag: 'wx', mode: 0o600 })
  if (v.save) write(v.save, JSON.stringify(result, null, 2))
  if (v.output) write(v.output, output)
  else console.log(output)
  if (v.check && result.blockers.length) process.exitCode = 2
}

main().catch(error => {
  const message = error?.code === 'EEXIST' ? 'Output exists. Choose a new path.' :
    error?.status ? 'Git or GitHub could not complete the request. Check access, history and unresolved conflicts.' :
    error instanceof Error ? error.message : 'Could not run the review.'
  console.error('Diffkite · ' + message.replace(/[\p{Cc}\p{Cf}]/gu, ' ').slice(0, 400))
  process.exitCode = 1
})
