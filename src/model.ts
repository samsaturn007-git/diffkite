export type Pull = { owner: string; repo: string; pull_number: number }
export type ConstantUse = 'token-lifetime' | 'bearer-parsing'
export type Edit = 'formatting' | 'security-call' | 'auth-enforcement' | 'auth-guard' | 'auth-other'
  | ConstantUse | 'auth-constants'
  | 'auth-state' | 'interceptor-registration' | 'logic' | 'other' | 'unknown'

export type Change = {
  filename: string
  previous_filename?: string
  untracked?: boolean
  status: string
  additions: number
  deletions: number
  edit?: Edit
}

export const tiers = ['Read closely', 'Skim', 'Lower review priority'] as const
export type Tier = (typeof tiers)[number]
export type Ranked = Change & { score: number; tier: Tier; reasons: string[] }
export type Usage = 'call' | 'read' | 'write' | 'import' | 're-export' | 'type'
export type Edge = { importer: string; target: string; kind: Usage }
export type Impact = {
  indirect?: { importer: string; target: string; via: string; depth: number }[]
  brokenImports?: { importer: string; target: string; name: string; line: number }[]
  // Internal lookup for pre-change planning. Public reports expose only relevant callers.
  callers?: Map<string, Edge[]>
  edges: Edge[]
  scanned: number
  notice?: string
  edits?: Map<string, Edit>
}
export type Report = {
  url: string
  head: string
  base: string
  total: number
  lines: number
  files: Ranked[]
  impact: Impact
  warnings: string[]
  summary?: string
}
