# Working with Diffkite

## Install once

Use Git and Node.js 24 or newer with npm. Choose **one installer per agent** to avoid duplicate skills. Both include the CLI, dashboard, parsers and licenses. Start a fresh session in your Git project after installation.

### Install with skills.sh

Run the [Diffkite skill](https://skills.sh/samsaturn007-git/diffkite/diffkite) installer from your project. Choose the agents and scope if prompted.

```sh
npx skills add samsaturn007-git/diffkite
```

To select both Claude Code and Codex explicitly, append `-a claude-code -a codex`. Use `-g` to install across projects. A project installation adds the skill under `.agents/skills/diffkite/` and records its source in `skills-lock.json`. The installer can link agent-specific paths to this copy.

Check the installation with `npx skills list`, update it with `npx skills update diffkite`, or remove it with `npx skills remove diffkite`. For a global installation, include `-g` on these commands too.

### Install with Diffkite setup

To install for both agents across projects directly from [npm](https://www.npmjs.com/package/diffkite), use this command. If you already have the CLI, you can also run `diffkite setup`.

```sh
npx diffkite setup
```

For an offline install, extract [diffkite.zip](https://github.com/samsaturn007-git/diffkite/releases/latest/download/diffkite.zip) and run `node dist/cli.mjs setup` in the extracted folder. The locations and flags below apply to Diffkite setup.

| Target | Default location | `--project` location | Prompt |
| --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/diffkite` | `.claude/skills/diffkite` | `/diffkite review` |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `~/.agents/skills/diffkite` | `.agents/skills/diffkite` | `$diffkite review` |

- Select an agent with `--agent codex` or `--agent claude`. The default is `both`.
- For a project install, run the CLI from the target Git repository. Project installs create visible files, including a copy of the runtime for each agent. Choose user scope to keep these files outside the diff.
- Run `npx diffkite@latest setup` with the same flags for an update. Add `--remove` to remove that scope. If the installer reports edited files, back up the existing folder and move it aside. It checks a file manifest before replacing anything.
- To try the plugin without a persistent Claude install, launch `claude --plugin-dir /absolute/path/to/Diffkite` and use `/diffkite:diffkite review`. The repository also includes a [portable plugin manifest](../plugin.json) for [Codex plugin packaging](https://developers.openai.com/codex/plugins/build/). Use one installation method at a time to avoid duplicate discovery.
- Install the CLI with `npm install -g diffkite` or try `npx diffkite demo` without a global install. For offline use, download [diffkite.tgz](https://github.com/samsaturn007-git/diffkite/releases/latest/download/diffkite.tgz) and run `npm install --global --offline ./diffkite.tgz`. Remove the CLI with `npm uninstall -g diffkite`.

## Moving from AIRISK

Use `diffkite` in the terminal, `/diffkite` in Claude Code, `$diffkite` in Codex and `diffkite_analyze` in MCP. Reinstall the skills and update any hooks that reference the old command. Version 1 handoff files still work. Setup leaves previous installations in place. To retire them, use the original installer with `setup --remove` after checking the new skills.

Rename `.airisk.json` to `.diffkite.json` when convenient. Both local and GitHub reviews prefer the new filename on the base revision and fall back to the old filename when it is absent. A change cannot replace rules already on the base during its own review. When switching the GitHub Action, retire the old workflow in the same change to avoid duplicate comments.

## Choose a workflow

Use the same mode after `/diffkite`, `$diffkite` or the terminal command `diffkite`. Prompts can use natural language. The terminal accepts flags.

| Mode | When to use it |
| --- | --- |
| `plan` | Before editing, locate likely source files, their callers and acceptance cases from a request. |
| `review` | Rank the diff, explain priorities and identify checks. This is the default. |
| `verify` | Check each requirement against changed lines and reported tests. |
| `impact` | Trace direct and indirect importers, including remaining references to removed named exports. |
| `test` | Choose regression cases, expected outcomes and related test files. |
| `fix` | Generate a correction plan. The agent can implement approved corrections and verify them again. |
| `explain` | Summarize what changed and which behaviors to try. Ask the agent to explain the actual code for a nontechnical audience. |
| `ship` | List gaps, failed checks, scope questions and release checks. No publishing or merging occurs. |
| `handoff` | Capture a portable review with requirements, completed work, decisions, files, outstanding tasks, risks, tests and next steps. |

### Select the diff

| Flags | Comparison |
| --- | --- |
| none | HEAD to working tree, including staged, unstaged and non-ignored new files. Before the first commit the base is empty. |
| `--staged` | HEAD to the index, including index versions of callers and tests. |
| `--unstaged` | Index to working tree plus non-ignored new files. |
| `--tracked` | Exclude untracked files from a working-tree review. |
| `--base main` | Merge base with main to the current working tree. Add `--staged` for the index. |
| `--base main --head HEAD` | Merge base to committed branch tip, excluding local edits. |
| `--pr URL` | GitHub PR using the same engine as the Action. Cannot be combined with local selections. |

Use a trusted local checkout. Git uses its normal repository configuration, including configured clean filters. Diffkite disables external diff, text conversion, filesystem monitors, interactive prompts and lazy fetches for local Git commands. Resolve conflicts first. The working tree can change during a scan, so rerun after concurrent edits finish.

### Verify a request

```sh
diffkite verify --intent "Add Google login" --intent "Keep email login working" \
  --scope 'src/auth/**' --scope 'tests/auth/**'
diffkite verify --intent-file ../requirements.txt
diffkite verify --task ../brief.json --json
```

Give one requirement per flag or line. For stronger checks, adapt [the sample brief](../examples/brief.json). Array fields are optional. A requirement can be a string or an object with the following fields.

| Field | Check |
| --- | --- |
| `text` | Required description. Keyword matches in added, removed and test lines point to evidence to read. |
| `paths` | Each repository-relative glob needs at least one comparable changed file. Only matching files are checked. |
| `contains` | Each case-sensitive literal must appear on an added non-test implementation line. |
| `preserve` | Each literal must appear in the same changed implementation file before and after the edit. Unchanged files require manual confirmation. |
| `absent` | Each literal must be removed from an implementation line and absent from the compared files. |
| `tests` | Each named check needs a reported pass for the current snapshot. |

The top-level `scope` accepts allowed paths, including tests. Both names of a move must match. Without an explicit scope, Diffkite flags high-priority changes lacking a requirement match for human review. A scope alert is a question about intent.

Plain text uses word overlap and cannot prove behavior. Check cited lines, including any potential broken imports. Literal checks are also textual and can match strings or comments. The four outcomes are **no evidence**, **needs review**, **conflict** and **checks matched**. Only explicit checks with current test evidence can reach the last state. There is no automatic approval.

Run relevant tests separately in an isolated, trusted environment. Record the actual outcomes, using the test names from the brief.

```sh
diffkite ship --task ../brief.json --passed "Google login succeeds" \
  --passed "Existing email login" --failed "Canceled sign-in leaves no session" --check
```

The flags record supplied observations and cannot authenticate them. A result in `results` has a `name`, a `status` of `passed`, `failed` or `skipped`, an optional `note` and the report’s `revision`. A missing or different revision is historical evidence. The latest current outcome for each name is used. Local revisions identify the selected diff and comparable contents. Changes to excluded, oversized or binary data can be invisible to the fingerprint. Recheck after changes to the environment or dependencies.

By default a completed scan exits 0. `--check` exits 2 for open checks, including missing requirements or missing current test evidence. Invalid input or analysis failure exits 1. A score alone cannot determine release readiness.

### Hand off from Claude Code to Codex or back

```sh
diffkite handoff --task ../brief.json --done "Added the provider" \
  --decision "Reuse existing sessions" --failed "Canceled sign-in leaves no session" \
  --todo "Recheck cancellation" --risk "Account linking needs review" \
  --save ../handoff.json --output ../handoff.md

diffkite review --resume ../handoff.json
diffkite verify --task ../revised-brief.json --since ../handoff.json
```

Use the same repository on the receiving side. By default, `--resume` restores the saved local diff selection. Pass a selection explicitly to change it. For a PR, supply its URL again with `--pr`. A handoff transfers context, not source files. Share the branch or patch separately when moving machines. `--resume` restores the brief, decisions and results, then analyzes the current selection. It never fetches a URL or runs commands from a saved file. `--since` compares paths and fingerprints without adopting the previous brief. A path disappearing from the diff could mean a commit or a revert. Confirm which occurred.

Use `--memory ../project.json` to reuse the `conventions`, `procedures`, `decisions` and `mistakes` arrays from a brief. They are context for the agent. No commands are executed from them. Save a new report after each review. Keep reports outside the reviewed tree or in a Git-ignored directory. The specific untracked report supplied to `--resume` or `--since` is excluded from that scan.

Markdown goes to stdout by default. `--json` or `--format json` returns the full versioned report. Use `--compact` for a short JSON preview with 12 top files, direct callers and requirement leads. Use the full report for detailed evidence or handoff. `--save` always writes JSON and `--output` uses the selected format. Both create new files and refuse overwrites. Reports include paths, rules, fingerprints and user-provided text. They omit raw source files, patches and environment values. Remove secrets from briefs and inspect reports before sharing.

### Optional automatic review

After installing the terminal command, merge this example into trusted [Claude Code settings](https://code.claude.com/docs/en/hooks) at `.claude/settings.json` or [Codex hooks](https://learn.chatgpt.com/docs/hooks) at `.codex/hooks.json`. Use the absolute path to your trusted executable if your agent has a different PATH. Review and enable the hook in the host if prompted.

```json
{
  "hooks": {
    "Stop": [
      { "hooks": [{ "type": "command", "command": "diffkite hook", "timeout": 30 }] }
    ]
  }
}
```

The hook reads the current local diff, reports a count of high-priority files and potentially broken imports, and never blocks or restarts the agent. Remove just this entry to disable it. It runs after every turn, so prefer on-demand reviews in large projects.

### Other agents and MCP

Use `diffkite review --json` from any terminal-capable agent. For a local stdio MCP client, configure the installed executable with the single argument `mcp` and set the process working directory to the target repository. An alternative is `node` with arguments `/absolute/path/to/Diffkite/dist/cli.mjs` and `mcp`. No skill or API key is required for MCP.

The read-only tool `diffkite_analyze` accepts local selections, a mode and an inline task. It returns Markdown and structured content. It has no arbitrary file, command, network or install arguments.

```json
{
  "mode": "verify",
  "staged": true,
  "task": { "requirements": ["Add Google login"], "scope": ["src/**", "tests/**"] }
}
```

### Troubleshooting

- If the command is missing, open a new session, check the skill paths above and confirm `node --version` is 24 or newer in the agent’s terminal.
- If a committed feature shows no files, choose `--base main --head HEAD`. Fetch missing branch history first.
- If a comparison is incomplete, inspect the skipped files manually. Local scans read up to 4,000 eligible text files per side, 256 KiB per file and 24 MiB total per side. Credential-like names, symlinks, binary files, minified JavaScript and dependency folders have limited or no text evidence. GitHub comparisons retain supported source files from archives. See [coverage](scoring.md#coverage).
- If a PR is inaccessible, check the URL, GitHub permissions and API rate limit. The dashboard binds only to loopback. Stop it with Ctrl+C on shared machines.
