![Diffkite — Know which file to read first.](https://raw.githubusercontent.com/samsaturn007-git/diffkite/main/docs/media/header.png)

**Diffkite** ranks the files in a Git diff, shows which code calls them, and checks the changes against your original request. Start in the terminal, open the local dashboard, or pick up the same review in Claude Code or Codex.

[Website](https://samsaturn007-git.github.io/diffkite/) · [Install](#install) · [40-second walkthrough](#why-does-pickup-cost-6) · [Terminal demo](#terminal-demo) · [Claude Code and Codex](#claude-code-and-codex) · [GitHub PRs](#review-a-pull-request) · [Releases](https://github.com/samsaturn007-git/diffkite/releases)

<p align="center">
  <a href="https://samsaturn007-git.github.io/diffkite/media/product-demo.mp4">
    <img src="https://raw.githubusercontent.com/samsaturn007-git/diffkite/main/docs/media/product-demo.jpg" width="560" alt="Who added $6 to pickup? Diffkite traces the charge to a missing line in checkout.ts."><br>
    <strong>▶ Watch the 30-second product demo</strong>
  </a>
</p>

## Install

You need **Git and Node.js 24+** with npm on macOS, Linux or Windows.

**Install the CLI** from [npm](https://www.npmjs.com/package/diffkite) and run `diffkite demo` to try the sample checkout.

```sh
npm install -g diffkite
```

**Install the agent skill** with [skills.sh](https://skills.sh/samsaturn007-git/diffkite). Run this in your project and choose your agents and install scope if prompted.

```sh
npx skills add samsaturn007-git/diffkite
```

Open a new session and try `/diffkite review` in Claude Code or `$diffkite review` in Codex. The skill includes the CLI, parsers and dashboard. Local reviews work offline without an API key or a global install.

Prefer to set up both agents for your user account with npm? Use [`npx diffkite setup`](#claude-code-and-codex) instead.

<details>
<summary>Try it with npx, update, uninstall or get the offline ZIP</summary>

Try the demo without installing the CLI globally. Use `npx diffkite review` to inspect your own Git repository.

```sh
npx diffkite demo
```

Use the installer you chose originally.

| Installed with | Update | Uninstall |
| --- | --- | --- |
| skills.sh | `npx skills update diffkite` | `npx skills remove diffkite` |
| Diffkite setup | `npx diffkite@latest setup` | `npx diffkite setup --remove` |
| Global CLI | `npm install -g diffkite@latest` | `npm uninstall -g diffkite` |

For a global skills.sh install, add `-g` to the skills update or remove command.

For an offline install, download `diffkite.tgz` or `diffkite.zip` and `SHA256SUMS.txt` from the [same release](https://github.com/samsaturn007-git/diffkite/releases/latest). Compare the file’s SHA-256 digest with the listed value. Install the local tarball with `npm install -g --offline ./diffkite.tgz` or extract the ZIP and run `node dist/cli.mjs` from its folder. The ZIP’s `install.command` and `install.cmd` install the agent skills.

</details>

## Why does pickup cost $6?

A shop raises its free shipping threshold from $50 to $75. The delivery test passes, yet a customer picking up a $30 order pays $36. Follow the change from the dashboard to the failing test and the handoff.

![Animated walkthrough of Diffkite ranking checkout.ts first, tracing its callers, finding the missing pickup check and passing the failed test to Codex.](https://raw.githubusercontent.com/samsaturn007-git/diffkite/main/docs/media/diffkite.gif)

*40 seconds · The final seven seconds use rapid cuts.* [Download the MP4 with sound](https://github.com/samsaturn007-git/diffkite/releases/latest/download/diffkite-demo.mp4)

## Terminal demo

```sh
diffkite demo
```

Diffkite builds a temporary Git repository, reviews the four changed files against a brief, and removes the sample afterward. It leaves your project untouched.

![Terminal demo showing the review order, the missing pickup condition and the separate Node test that expects zero but receives six.](https://raw.githubusercontent.com/samsaturn007-git/diffkite/main/docs/media/terminal.gif)

### Replay the checkout bug

Keep a fresh copy of the sample and enter its directory. In Bash or Zsh, use the command below. In PowerShell, use `Set-Location (diffkite demo --path)`.

```sh
cd "$(diffkite demo --path)"
```

```sh
diffkite review                     # Read checkout.ts first
diffkite impact                     # Find the cart and receipt callers
diffkite verify --task ../brief.json
node --test tests/*.test.ts
```

The sample brief asks Diffkite to preserve `method === 'pickup'`. The diff removed that condition, so **verify** reports a conflict. The test confirms a $6 fee on the $30 pickup order.

```diff
- if (method === 'pickup') return 0
- return total >= 50 ? 0 : 6
+ return total >= 75 ? 0 : 6
```

**Delivery threshold** passes. **Free pickup** fails on purpose. Record the results you saw and resume the review.

```sh
diffkite handoff --task ../brief.json --passed "Delivery threshold" --failed "Free pickup" --save ../handoff.json
diffkite review --resume ../handoff.json
```

Restore the pickup check in `src/checkout.ts` above the return statement. Rerun the tests and resume again. Both tests now pass, and Diffkite marks the previous results as historical because the code changed.

## Claude Code and Codex

Choose one installer per agent. The [skills.sh installer](https://skills.sh/samsaturn007-git/diffkite/diffkite) lets you select individual agents. To target Claude Code and Codex explicitly in a project, run this from the project root.

```sh
npx skills add samsaturn007-git/diffkite -a claude-code -a codex
```

Alternatively, use Diffkite’s npm installer for both agents across your projects. If you already have the global CLI, `diffkite setup` does the same thing.

```sh
npx diffkite setup
```

Start a new agent session in your Git project. Enter the prompts in the agent’s input box.

| Task | Claude Code | Codex |
| --- | --- | --- |
| Review changes | `/diffkite review` | `$diffkite review` |
| Check a requirement | `/diffkite verify Keep pickup free` | `$diffkite verify Keep pickup free` |
| Save a review | `/diffkite handoff Save to ../handoff.json` | `$diffkite handoff Save to ../handoff.json` |
| Resume a review | `/diffkite review Resume from ../handoff.json` | `$diffkite review Resume from ../handoff.json` |

The example below shows prompts for Claude Code and Codex with excerpts from the reports produced by their installed skills. The handoff keeps the brief, decisions, and reported test results. Share the branch or patch separately when you switch machines.

![Animated terminal demo of saving the failed pickup check with the Claude Code skill and reopening the same handoff with the Codex skill.](https://raw.githubusercontent.com/samsaturn007-git/diffkite/main/docs/media/skills.gif)

With `diffkite setup`, append `--agent claude` or `--agent codex` to target one agent. Use `--project` for a repository install. The [agent guide](docs/agents.md) covers all nine modes, [structured briefs](examples/brief.json), JSON output, hooks and the read-only MCP tool.

## Review your own changes

Run these commands in a Git project. The default selection includes staged, unstaged and non-ignored new files.

```sh
diffkite review
diffkite review --staged
diffkite impact --base main --head HEAD
diffkite web
```

Open the local URL printed by `diffkite web`. Use **Test plan** to select checks, **Copy agent task** to pass them along, or **Save handoff** to export JSON. Check reports for sensitive paths and notes before sharing.

<details>
<summary>See the dashboard and learn how to read a report</summary>

![Four changed files in the dashboard. Checkout ranks first with two direct callers and two test references.](https://raw.githubusercontent.com/samsaturn007-git/diffkite/main/docs/media/dashboard.png)

- **Review** groups files into *Read closely* (65–100), *Skim* (25–64), and *Lower review priority* (0–24). The [score](docs/scoring.md) guides reading order. It cannot predict whether a file contains a bug.
- **Impact** follows imports in JavaScript, TypeScript, Python, Java and Go. Dynamic dependencies can be missed. Test references add zero points. See [coverage and limits](docs/scoring.md#coverage).
- **Verify** separates implementation changes, test changes, removed lines and gaps. A [structured brief](examples/brief.json) lets you name paths, code that must stay, and expected tests.
- **Test** suggests checks. The CLI never runs project tests, edits your code or approves a merge. `--passed` and `--failed` record outcomes you supply. Add `--check` to exit with status 2 for outstanding checks.

</details>

## Review a pull request

```sh
diffkite review --pr https://github.com/ivakalol/instant-paste/pull/1
```

This reads GitHub without posting. Set `GITHUB_TOKEN` for private repositories or higher rate limits. See the [30-file example](examples/instant-paste.md), [105-file example](examples/bquery.md) and [comparison across ten pull requests](docs/validation.md).

For automatic comments, run `diffkite github` in the target repository. Inspect and commit the generated local Action and workflow. The [workflow](.github/workflows/diffkite.yml) uses `pull_request_target`. Keep checkout on the trusted `github.sha` and never run pull request code in that job. The Action reads the archives in memory and updates its own comment. If posting is denied, look in the job summary.

<details>
<summary>Configure sensitive paths and optional summaries</summary>

Put `.diffkite.json` at the repository root. The Action reads rules from the base commit. Matches on either side of a rename start at 90 or higher.

```json
{ "sensitivePaths": ["services/ledger/**", "**/permissions.ts", ".github/workflows/**"] }
```

The optional Action summary sends the file count and metadata for up to 20 paths, including filenames, to the [OpenAI Responses API](https://developers.openai.com/api/docs/quickstart). It excludes patches and source text. To opt in, set the `OPENAI_API_KEY` repository secret and uncomment the workflow’s `with` block. The default model is `gpt-4.1-mini` with a 160-token output cap. Fork PRs can also incur charges. Local analysis uses no model.

</details>

## Development

```sh
npm ci --ignore-scripts
npm run check
npm run package
npm test
```

Packaging rebuilds `dist/`, refreshes the standalone skill in `skills/diffkite/`, and stages the CLI tarball, offline ZIP, demo MP4 and SHA-256 checksums in `release/`. Commit the rebuilt files alongside source changes. Run `npm run --silent preview -- PR_URL` to preview the Action’s comment.

[MIT license](LICENSE) · [Agent guide](docs/agents.md) · [Reviewer feedback](docs/evidence.md) · [Release notes](https://github.com/samsaturn007-git/diffkite/releases/latest)
