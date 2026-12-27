[![Diffkite — Know which file to read first. Watch the 40-second checkout demo.](docs/media/diffkite.gif)](https://samsaturn007-git.github.io/diffkite/)

**Diffkite** gives you a reading order for a Git diff. It explains why a file deserves attention, shows which code calls it, and checks what changed against the original request. Use it from your terminal, browser, Claude Code, or Codex.

[Watch the demo](https://samsaturn007-git.github.io/diffkite/) · [Try the example](#replay-the-checkout-bug) · [Install the skills](#use-claude-code-or-codex) · [Review a pull request](#review-a-pull-request) · [Scoring rules](docs/scoring.md)

## Start a review

You need **Git and Node.js 24 or newer**. The CLI and parsers are bundled. Local reviews work offline without an API key.

```sh
git clone https://github.com/samsaturn007-git/diffkite.git
cd diffkite
npm install --global --offline --ignore-scripts .
```

This links the `diffkite` command to your checkout. Keep that folder in place. To skip the global install, use `node /absolute/path/to/diffkite/dist/cli.mjs` in place of `diffkite`.

In a Git project with changes, run one of these commands.

```sh
diffkite review                      # Staged, unstaged and new files
diffkite web                         # Open the local URL it prints
diffkite review --staged             # Only what will go into the next commit
diffkite impact --base main --head HEAD
```

![Diffkite dashboard showing four changed files. Checkout ranks first with two direct callers and two test references.](docs/media/dashboard.png)

## Replay the checkout bug

A shop raises its free shipping threshold from $50 to $75. Pickup should still be free. The delivery test passes, but a customer picking up a $30 order now pays **$6 extra**. Where did that charge come from?

From the Diffkite checkout, run the [example script](examples/checkout.mjs). It creates a temporary Git repository with an intentionally broken change, plus a brief just outside the repository. These commands use a POSIX shell.

```sh
shop="$(node examples/checkout.mjs)"
cd "$shop"
diffkite review
diffkite impact
diffkite verify --task ../brief.json
```

| Score | File | What to look for |
| ---: | --- | --- |
| 100 | `src/checkout.ts` | The shipping calculation changed. Both the cart and receipt call it. |
| 40 | `src/banner.ts` | The banner advertises the new threshold. |
| 20 | `tests/delivery.test.ts` | The new test covers delivery on both sides of $75. |
| 5 | `README.md` | The documentation still promises free pickup. |

The brief asks Diffkite to preserve `method === 'pickup'`. The line disappeared, so **verify** reports a conflict. A reviewer can see why the new calculation charges every order below $75.

```diff
- if (method === 'pickup') return 0
- return total >= 50 ? 0 : 6
+ return total >= 75 ? 0 : 6
```

Run the shop’s tests yourself. One failure is intentional.

```sh
node --test tests/*.test.ts
```

**Delivery threshold** passes. **Free pickup** expects 0 and receives 6. Record the outcomes and save a handoff for another session.

```sh
diffkite handoff --task ../brief.json --passed "Delivery threshold" \
  --failed "Free pickup" --save ../handoff.json
diffkite review --resume ../handoff.json
```

Restore the pickup line above the return statement and run the tests again. Resume once more to see the changed file. Diffkite labels earlier results as historical when the reviewed snapshot changes. Share the branch or patch separately if you switch machines.

## Use Claude Code or Codex

Run `diffkite setup` to install both skills. Alternatively, [download the ZIP](https://github.com/samsaturn007-git/diffkite/archive/refs/heads/main.zip), extract it, and open `install.command` on macOS or `install.cmd` on Windows. Start a **new agent session** in the repository you want to review.

| Task | Claude Code | Codex |
| --- | --- | --- |
| Review the diff | `/diffkite review` | `$diffkite review` |
| Check the brief | `/diffkite verify Keep pickup free` | `$diffkite verify Keep pickup free` |
| Save context | `/diffkite handoff Save to ../handoff.json` | `$diffkite handoff Save to ../handoff.json` |
| Resume work | `/diffkite review Resume from ../handoff.json` | `$diffkite review Resume from ../handoff.json` |

You can install one skill with `--agent claude` or `--agent codex`. Add `--project` for a repository install or `--remove` to uninstall. The [agent guide](docs/agents.md) covers all nine modes, structured briefs, JSON output, hooks and the read-only MCP tool.

## How to read a report

- **Review** groups files into *Read closely* (65–100), *Skim* (25–64), and *Lower review priority* (0–24). The score measures review priority. It gives no probability that a file contains a bug.
- **Impact** follows imports in JavaScript, TypeScript, Python, Java and Go. Dynamic dependencies can be missed. Test references contribute zero points. See [coverage and limits](docs/scoring.md#coverage).
- **Verify** separates code, tests, removed lines and gaps. Plain-language requirements find leads. A [structured brief](examples/brief.json) lets you name paths, code that must stay, and expected tests.
- **Test** suggests checks. The CLI never runs project tests, edits your code or approves a merge. `--passed` and `--failed` record outcomes you supply. Add `--check` to exit with status 2 for outstanding checks.

Use **Test plan** in the dashboard to choose checks and **Copy agent task** to pass them along. **Save handoff** exports JSON. Review reports for sensitive paths and notes before sharing.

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

Packaging rebuilds the two entry points in `dist/` and creates an offline ZIP and npm tarball. Commit the rebuilt files alongside source changes. Run `npm run --silent preview -- PR_URL` to preview the Action’s comment.

[MIT license](LICENSE) · [Agent guide](docs/agents.md) · [Reviewer feedback](docs/evidence.md) · [Download the demo](https://samsaturn007-git.github.io/diffkite/media/diffkite.mp4) · [7-second launch clip](https://samsaturn007-git.github.io/diffkite/media/launch.mp4)
