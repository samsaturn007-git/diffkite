import { Minimatch } from 'minimatch'
import type { Change, Edge, Ranked, Usage } from './model.ts'

export const policyFiles = ['.diffkite.json', '.airisk.json']

export function sensitivePaths(content: string): Minimatch[] {
  const config = JSON.parse(content)
  if (!config || Object.keys(config).some(k => k !== 'sensitivePaths') ||
      !Array.isArray(config.sensitivePaths) || config.sensitivePaths.length > 100) {
    throw new Error('Expected an object with up to 100 sensitivePaths.')
  }
  return config.sensitivePaths.map((pattern: unknown) => {
    if (typeof pattern !== 'string' || !pattern.trim() || pattern.length > 256 ||
        /^[/!]/.test(pattern) || pattern.startsWith('./')) {
      throw new Error('Use repository-relative globs.')
    }
    return new Minimatch(pattern, {
      dot: true, nocomment: true, nonegate: true, nobrace: true, noext: true,
    })
  })
}

const critical: [RegExp, string][] = [
  [/(^|[/.])dockerfile\b|(^|\/)(docker-)?compose([.-][^/]*)?\.ya?ml$/i, 'Container configuration'],
  [/(^|\/)(agents|claude|copilot-instructions)\.md$|^\.github\/instructions\//i, 'Coding agent instructions'],
  [/(^|\/)(\.github\/(workflows|actions)\/|\.gitlab-ci\.yml$|\.circleci\/|\.(diffkite|airisk)\.json$|codeowners$|action\.ya?ml$)|\.tf(vars)?$/i, 'CI, deployment or review policy'],
  [/(^|\/)(\.env($|\.)|\.npmrc$|\.gitmodules$)|\.(pem|p12|key)$/i, 'Credentials or environment settings'],
  [/(^|\/)(migrations?\/|schema\.prisma$)|\.sql$/i, 'Database schema or SQL'],
  [/(^|\/)(package\.json|pyproject\.toml|requirements[^/]*\.txt|go\.mod|cargo\.toml|gemfile|pom\.xml|build\.gradle(\.kts)?)$/i, 'Dependencies or build scripts'],
]
const authentication = /(^|[./_-])(auth(n|z|entication|orization)?|oauth|login|sessions?)(?=[./_-]|$)/i
const protectedPath = /(^|[./_-])(permissions?|rbac|secrets?|passwords?|security|billing|payments?|checkout|crypto|jwt|(access|refresh|api)[_-]?tokens?)(?=[./_-]|$)/i
export function isTestPath(path: string) {
  // An e2e directory identifies tests. An e2e infix alone can select a build environment.
  if (/(^|\/)test_[^/]+\.py$|(?:Test|Tests|IT)\.java$/.test(path)) return true
  // Single-file suites and tsd type tests are common in small npm packages.
  if (/(^|\/)(test|spec)\.[cm]?[jt]sx?$|(^|[./])test-d\.[cm]?tsx?$|(^|\/)test-d\/.*\.[cm]?tsx?$/i.test(path)) return true
  return /(^|\/)(__tests__|tests?|specs?|e2e)\/.*\.(?:[cm]?[jt]sx?|py|java|go|rs|rb|php)$|[._-](test|spec|cy)\.[^/]+$/i.test(path)
}
const docs = /\.(md|rst|adoc)$/i
const lockfile = /(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?|cargo\.lock|go\.sum|poetry\.lock|composer\.lock|gemfile\.lock)$/i

function baseline(path: string, clientState: boolean, compared: boolean): [number, string] {
  for (const [pattern, reason] of critical) {
    if (pattern.test(path)) return [75, reason]
  }
  if (lockfile.test(path)) return [50, 'Resolved dependency versions']
  if (docs.test(path)) return [5, 'Documentation']
  const normalized = path.replace(/([a-z])([A-Z])/g, '$1-$2')
  const authName = authentication.test(normalized)
  const protectedName = protectedPath.test(normalized)
  if (isTestPath(path)) return authName || protectedName ? [30, 'Tests for sensitive code'] : [20, 'Test coverage']
  if (/\.(css|less|scss|sass)$/i.test(path)) return [25, 'Stylesheet']
  if (protectedName) return [80, 'Access, security or payment path']
  if (clientState) return [50, 'Client authentication state']
  // Broad authentication names are a fallback. A successful comparison gives
  // us a more specific reason to prioritize the edit, regardless of its name.
  if (authName && !compared) return [80, 'Authentication path without syntax comparison']
  if (/\.[cm]?[jt]sx?$|\.py$|\.go$|\.rs$|\.rb$|\.java$|\.php$/i.test(path)) return [35, 'Source code']
  return [30, 'Other file type']
}

function dependencies(edges: Edge[], reasons: string[]) {
  const usage: Record<Usage, number> = { call: 0, write: 0, read: 0, import: 0, 're-export': 0, type: 0 }
  let tests = 0
  for (const edge of edges) {
    if (isTestPath(edge.importer)) tests++
    else usage[edge.kind]++
  }
  const count = (n: number, label: string, suffix = '') => {
    if (n) reasons.push(n + ' ' + label + (n === 1 ? '' : 's') + suffix)
  }
  count(usage.call, 'direct caller')
  count(usage.write, 'state-changing caller')
  count(usage.read, 'read-only consumer')
  count(usage.import, 'value import')
  count(usage['re-export'], 're-export')
  count(usage.type, 'type-only import')
  count(tests, 'test reference', ' (0 points)')
  const callers = usage.call + usage.write
  const points = 10 * callers + 2 * usage.read + 8 * usage.import + Math.min(9, 3 * usage['re-export'])
  return { callers, points: Math.min(30, points) }
}

export function rank(changes: Change[], patterns: Minimatch[], edges: Edge[]): Ranked[] {
  const byTarget = Map.groupBy(edges, edge => edge.target)

  return changes.map((change): Ranked => {
    const { filename, previous_filename, status, additions, deletions } = change
    const paths = previous_filename ? [filename, previous_filename] : [filename]
    // Renaming a protected file must never drop it into a lower tier.
    const test = isTestPath(filename)
    const clientState = change.edit === 'auth-state' && !test && status !== 'renamed'
    const compared = status !== 'renamed' && change.edit !== undefined && change.edit !== 'unknown'
    let [score, reason] = paths.map(path => baseline(path, clientState, compared)).sort((a, b) => b[0] - a[0])[0]!
    const reasons = [reason]
    const sensitiveRule = patterns.find(pattern => paths.some(path => pattern.match(path)))
    if (sensitiveRule) {
      score = Math.max(score, 90)
      reasons.unshift('Sensitive path (' + sensitiveRule.pattern + ')')
    }
    const verifiedFormat = change.edit === 'formatting' && status === 'modified'
    const enforcement = change.edit === 'auth-enforcement' && !test
    const securityCall = change.edit === 'security-call' && !test
    const sensitiveLogic = enforcement || securityCall || (change.edit === 'logic' &&
      (Boolean(sensitiveRule) || reason === 'Access, security or payment path'))
    if (verifiedFormat) {
      reasons.unshift('Formatting only · matching syntax trees')
    } else if (enforcement || securityCall) {
      score = Math.max(score, 80)
      reasons.push(enforcement ? 'Authentication or signature enforcement' : 'Security-related call changed')
    } else if (change.edit === 'interceptor-registration' && !test) {
      score = Math.max(score, 65)
      reasons.push('Global HTTP interceptor registration changed')
    } else if (change.edit === 'auth-guard' && !test) {
      score = Math.max(score, 65)
      reasons.push('Condition controlling authentication or signing changed')
    } else if (!test && (change.edit === 'token-lifetime' || change.edit === 'bearer-parsing' ||
        change.edit === 'auth-constants')) {
      score = Math.max(score, 65)
      reasons.push(change.edit === 'token-lifetime' ? 'Constant controls token expiration' :
        change.edit === 'bearer-parsing' ? 'Constant controls Bearer header parsing' :
        'Constants control token expiration and Bearer header parsing')
    } else if (change.edit === 'auth-other' && !test) {
      // Keep stronger path rules. The ordinary 40 already includes the executable edit.
      score = Math.max(score, 40)
      reasons.push('Executable edit with unchanged authentication calls and guards')
    } else if (change.edit === 'logic' || clientState) {
      if (status === 'modified' && !test) score += 5
      reasons.push('Executable code changed')
    } else if (change.edit === 'unknown' && status !== 'renamed') {
      reasons.push('Syntax comparison unavailable')
    }
    if (reason === 'Test coverage' && deletions > 0 && status !== 'removed') {
      score += 10
      reasons.push('Existing test lines changed')
    }
    if (status === 'removed') {
      score += 30
      reasons.push('File removed')
    } else if (status === 'renamed') {
      score += 10
      reasons.push('File moved')
    }
    const lines = additions + deletions
    if (!lines && status !== 'renamed') {
      score = Math.max(score, 35)
      reasons.push('No line counts reported')
    }
    if (!verifiedFormat && lines >= 100 && !docs.test(filename) && !lockfile.test(filename)) {
      score += lines >= 500 ? 30 : 15
      reasons.push(lines >= 500 ? '500+ lines changed' : '100+ lines changed')
    }
    const { points, callers } = dependencies(byTarget.get(filename) ?? [], reasons)
    score += points

    // Path, size or popularity alone never suffice for a maximum score.
    score = Math.min(sensitiveLogic && callers >= 2 ? 100 : 95, score)
    if (verifiedFormat) score = sensitiveRule ? 90 : 5
    return {
      ...change, reasons, score,
      tier: score >= 65 ? 'Read closely' : score >= 25 ? 'Skim' : 'Lower review priority',
    }
  }).sort((a, b) => b.score - a.score ||
    b.additions + b.deletions - a.additions - a.deletions ||
    a.filename.localeCompare(b.filename, 'en'))
}
