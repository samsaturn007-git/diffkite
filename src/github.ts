import { Octokit } from '@octokit/rest'
import type { Change, Impact, Pull, Report } from './model.ts'
import { policyFiles, rank, sensitivePaths } from './risk.ts'
import { impact, type Sources } from './impact.ts'

export function parsePull(url: string): Pull {
  const match = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/pull\/(\d+)\/?$/.exec(url)
  if (!match || !Number(match[3])) throw new Error('Expected https://github.com/OWNER/REPO/pull/NUMBER')
  return { owner: match[1]!, repo: match[2]!, pull_number: Number(match[3]) }
}

export function client(token?: string) {
  return new Octokit({
    auth: token || undefined, baseUrl: process.env.GITHUB_API_URL, request: { timeout: 30_000 },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  })
}

async function rules(api: Octokit, pull: Pull, ref: string, warnings: string[]) {
  for (const path of policyFiles) {
    try {
      const { data } = await api.rest.repos.getContent({ owner: pull.owner, repo: pull.repo, path, ref })
      if (!('content' in data) || data.size > 32_768 || data.encoding !== 'base64') throw new Error()
      return sensitivePaths(Buffer.from(data.content, 'base64').toString())
    } catch (error) {
      if ((error as { status?: number }).status === 404) continue
      warnings.push('Could not read ' + path + ' from the base commit. Only built-in rules ran.')
      break
    }
  }
  return []
}

export async function inspect(pull: Pull, token?: string, context?: Sources): Promise<Report> {
  const api = client(token)
  const { data } = await api.rest.pulls.get(pull)
  const warnings: string[] = []
  const patterns = await rules(api, pull, data.base.sha, warnings)
  const changes: Change[] = []
  // Discard patches as each page arrives. Large diffs do not need to stay in memory.
  for await (const page of api.paginate.iterator(api.rest.pulls.listFiles, { ...pull, per_page: 100 })) {
    for (const { filename, previous_filename, additions, deletions, status } of page.data) {
      changes.push({ filename, previous_filename, additions, deletions, status })
    }
  }
  const lines = data.additions + data.deletions
  if (changes.length !== data.changed_files) {
    warnings.push('Partial list. GitHub returned ' + changes.length + ' of ' + data.changed_files +
      ' files. Unlisted files have no score.')
  } else if (lines !== changes.reduce((sum, file) => sum + file.additions + file.deletions, 0)) {
    warnings.push('GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.')
  }
  async function mergeBase() {
    const comparison = await api.rest.repos.compareCommitsWithBasehead({
      owner: pull.owner, repo: pull.repo, basehead: data.base.sha + '...' + data.head.sha, per_page: 1,
    })
    return comparison.data.merge_base_commit.sha
  }
  const graph: Impact = await impact(pull, data.head.sha, changes, mergeBase, token, context).catch(() => ({
    edges: [], scanned: 0, notice: 'Import map unavailable. Scores exclude syntax and dependency signals.',
  }))
  if (graph.notice) warnings.push(graph.notice)
  for (const change of changes) change.edit = graph.edits?.get(change.filename)
  return {
    url: data.html_url, head: data.head.sha, base: data.base.sha, total: data.changed_files, lines, warnings,
    files: rank(changes, patterns, graph.edges), impact: graph,
  }
}
