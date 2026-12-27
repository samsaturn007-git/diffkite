import { readFileSync } from 'node:fs'
import * as core from '@actions/core'
import { client, inspect } from './github.ts'
import { marker, render } from './render.ts'
import { summarize } from './summary.ts'

async function run() {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/')
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH!, 'utf8'))
  if (!owner || !repo || !Number.isSafeInteger(event.pull_request?.number)) {
    throw new Error('Pull request context required')
  }
  const token = core.getInput('github-token', { required: true })
  const pull = { owner, repo, pull_number: Number(event.pull_request.number) }
  const report = await inspect(pull, token)
  const key = core.getInput('openai-api-key')
  if (key) core.setSecret(key)
  await summarize(report, key, core.getInput('model') || 'gpt-4.1-mini')
  const server = process.env.GITHUB_SERVER_URL ?? 'https://github.com'
  const runUrl = server + '/' + owner + '/' + repo + '/actions/runs/' + process.env.GITHUB_RUN_ID
  const body = render(report, { runUrl })
  for (const warning of report.warnings) core.warning(warning)
  if (process.env.GITHUB_STEP_SUMMARY) {
    await core.summary.addRaw(render(report, { jobSummary: true })).write()
  }

  const api = client(token)
  const issues = api.rest.issues
  const issue = { owner, repo, issue_number: pull.pull_number }
  let previous
  for await (const page of api.paginate.iterator(issues.listComments, { ...issue, per_page: 100 })) {
    previous = page.data.find(comment => comment.user?.login === 'github-actions[bot]' &&
      comment.user.type === 'Bot' && comment.body?.startsWith(marker))
    if (previous) break
  }
  if (previous?.body === body) return
  const { data } = await api.rest.pulls.get(pull)
  if (data.head.sha !== report.head || data.base.sha !== report.base) {
    core.info('Pull request changed during analysis. Skipping stale results.')
    return
  }
  try {
    if (previous) await issues.updateComment({ owner, repo, comment_id: previous.id, body })
    else await issues.createComment({ ...issue, body })
  } catch (error) {
    if ((error as { status?: number }).status !== 403) throw error
    core.warning('No permission to comment. See the job summary and check pull-requests: write.')
  }
}

run().catch(error => {
  const status = error?.status ? ' (HTTP ' + error.status + ')' : ''
  core.setFailed('Diffkite could not complete PR triage' + status + '. Check the event, token and GitHub API access.')
})
