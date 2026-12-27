import { z } from 'zod'
import { inspect, parsePull } from './github.ts'
import { guide, modes, type Mode, type Guide } from './guide.ts'
import { task, taskSchema, type Input } from './intent.ts'
import { local, type Selection, type Snapshot } from './local.ts'

export async function snapshot(selection: Selection, pr?: string, historyFile?: string): Promise<Snapshot> {
  if (pr === undefined) return local(selection, process.cwd(), historyFile)
  if (Object.values(selection).some(Boolean)) throw new Error('Choose either a PR or a local Git selection.')
  const context = { after: new Map<string, string>(), before: new Map<string, string>() }
  const report = await inspect(parsePull(pr), process.env.GITHUB_TOKEN, context)
  return { report, scope: report.url, revision: report.base + '..' + report.head, ...context }
}

export const requestSchema = z.object({
  mode: z.enum(modes).default('review'), staged: z.boolean().optional(), unstaged: z.boolean().optional(),
  tracked: z.boolean().optional(), base: z.string().min(1).max(256).optional(),
  head: z.string().min(1).max(256).optional(), task: taskSchema.optional(),
}).strict()
export async function analyzeRequest(request: z.input<typeof requestSchema>, pr?: string): Promise<Guide> {
  const { mode, task: brief, ...selection } = requestSchema.parse(request)
  return runGuide(await snapshot(selection, pr), mode, brief ?? {})
}

export function runGuide(view: Snapshot, mode: Mode, input: Input, previous?: Parameters<typeof guide>[3]) {
  const brief = task(input)
  if ((mode === 'verify' || mode === 'plan') && !brief.requirements.length) {
    throw new Error('Supply the original request with --intent "..." or --task FILE.')
  }
  return guide(view, mode, brief, previous)
}
