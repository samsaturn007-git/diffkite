# Ten large Copilot pull requests

All ten merged public PRs were opened by the GitHub Copilot coding agent (`copilot-swe-agent`). Each had more than 10,000 changed lines. This establishes the opening account, without attributing every line to a model. The sample favors TypeScript projects so that both scoring and imports are exercised.

Diffkite ranked **1,269 files** across **321,416 additions and deletions**. The [dependency resolution comparison](dependency-score-changes.md) reran the ten public PRs with the local CLI release’s scoring engine. Three files gained points, 1,266 stayed the same and one changed tiers. The public entry point in ngx-vest-forms went from 50 to 80 as more imports resolved. These comparisons measure scoring changes. They cannot establish that a particular order catches more defects.

## Earlier scoring runs

The local replay used saved GitHub responses and source archives for the same ten PR heads and merge bases. Each head, file list, line total and all 2,527 importer–target pairs matched the previous run. The scanner read 1,733 JS/TS files.

## Security-sensitive constants

[Only one score changed](score-changes.md). In [mocker #202](../examples/mocker.md), [`session-token.const.ts`](https://github.com/dev-chat/mocker/blob/63a805f819132aa64dbf7c707a8deb85fe9b8ea7/packages/backend/src/shared/utils/session-token.const.ts) rose from **51 to 81**. It moved from 12th to 4th among 53 files and from Skim to Read closely. All 1,268 other scores stayed the same, including `auth.const.ts` at 43 and the session signer at 100.

The [signer](https://github.com/dev-chat/mocker/blob/63a805f819132aa64dbf7c707a8deb85fe9b8ea7/packages/backend/src/shared/utils/session-token.ts#L18-L29) adds `TOKEN_TTL_MS` to `Date.now()` to set the expiration claim. The [middleware](https://github.com/dev-chat/mocker/blob/63a805f819132aa64dbf7c707a8deb85fe9b8ea7/packages/backend/src/shared/middleware/authMiddleware.ts#L10-L19) uses `BEARER_PREFIX_LENGTH` to slice the authorization header before verification. These uses raise the starting score from 35 to 65 once. Each production import still adds eight points.

The [regression tests](../tests/constants.test.ts) isolate the two uses and check ordinary configuration in the same file.

| Change | Starting score | Import points | Final score |
| --- | ---: | ---: | ---: |
| Add the token lifetime alone | 65 | 8 | 73 |
| Add the Bearer prefix length alone | 65 | 8 | 73 |
| Add both as in mocker | 65 | 16 | 81 |
| Add a UI timeout | 35 | 8 | 43 |
| Modify a UI timeout | 40 | 8 | 48 |
| Modify only the UI timeout alongside unchanged authentication constants | 40 | 16 | 56 |

## Earlier authentication filename and behavior comparison

[Twenty scores changed across four PRs](filename-score-changes.md). Eight rose, twelve fell and 1,249 stayed the same. Seven files went from Skim to Read closely, and ten moved the other way. Read closely fell from 254 to 251, Skim rose from 925 to 928, and Probably safe stayed at 90. Only mocker’s session signer reached 100. The sample has no human-labeled defect set to measure accuracy.

In [jasper-ui #1477](https://github.com/cjmalloy/jasper-ui/pull/1477), the [application providers](https://github.com/cjmalloy/jasper-ui/blob/e9e15a9a0adb7af798a9b7fe750c1a5c80feafbe/src/main.ts#L118) changed from class registrations to an ordered list of functions. The registration change starts at 65. Each interceptor has one production import worth eight points. Tests contribute zero.

| File | Before | After | Position among 549 files |
| --- | ---: | ---: | ---: |
| `src/app/http/auth.interceptor.ts` | 88 | 73 | 13 → 50 |
| `src/app/http/csrf.interceptor.ts` | 48 | 73 | 196 → 48 |
| `src/app/http/rate-limit.interceptor.ts` | 48 | 73 | 211 → 49 |
| `src/main.ts` | 55 | 80 | 171 → 28 |

The registration file gained 15 more points for 115 changed lines. The signing logic in the auth interceptor stayed intact. Repeating the comparison with the file named `request.interceptor.ts` on both sides and the imports updated gave the same 73. [Regression tests](../tests/interceptors.test.ts) also cover a stable chain, reordering, removal, aliases, test-only registrations and missing syntax.

The other changes illustrate where the rules apply.

- **Jasper** switched checks that throw when signed out from `signedIn` to `signedIn()`. Diffkite treats this syntax change as an edit to an explicit access check. That raises `account.service.ts` to 95 even though the migration may preserve the same policy.
- **[Fakturace](../examples/fakturace.md)** installs `authenticateToken` in four route files. Each rose from 43 to 88. The login and registration forms now score 43 and 58.
- **[mocker](../examples/mocker.md)** kept its session signer at 100 and token-issuing controller at 95. Types, constants and a login page moved to Skim. The later comparison above restored `session-token.const.ts` to Read closely.
- **cron-reminder** adds a callback component that redirects to the home page. Its path previously earned 80. The parsed file scores 35.

## Earlier authentication guard comparison

[One score changed in the guard comparison](guard-score-changes.md). In jasper-ui #1477, `src/app/service/debug.service.ts` fell from **88 to 73** and moved from 14th to 51st among 549 files. It remains at 73 in the latest comparison.

The [startup code](https://github.com/cjmalloy/jasper-ui/blob/e9e15a9a0adb7af798a9b7fe750c1a5c80feafbe/src/main.ts#L36-L65) reads `debug.init$` before checking the account. The [edited condition](https://github.com/cjmalloy/jasper-ui/blob/e9e15a9a0adb7af798a9b7fe750c1a5c80feafbe/src/app/service/debug.service.ts#L15-L25) uses `environment.dev` in place of `isDevMode()` for automatic admin login. It gates a call to `this.getDebugToken()`, which still calls `signJwt()` with the same arguments.

[Regression tests](../tests/callers.test.ts) isolate the edits with the same caller weights. Angular injection in `src/main.ts` counts as one value import worth eight points. The spec contributes zero.

| Change to the service | Starting score | Final score | Review priority |
| --- | ---: | ---: | --- |
| Dependency injection alone | 40 | 48 | Skim |
| Development-mode condition alone | 65 | 73 | Read closely |
| Both edits in the PR | 65 | 73 | Read closely |
| Changed signing argument, simulated | 80 | 88 | Read closely |

## Earlier caller and test comparison

[Separating tests and weighting callers](caller-score-changes.md) lowered 212 scores, raised one and left 1,056 unchanged. Of the 75 files that changed tiers, 74 moved from Read closely to Skim and one moved from Skim to Read closely.

- **[mocker #202](../examples/mocker.md)** kept `session-token.ts` at 100. The signing and verification code starts at 80. The controller creates tokens and the authentication middleware verifies them. Those production calls add 10 each. The two spec files add zero. The frontend hook `useAuth.ts` moved from 80 to 50.
- **[Fakturace #1](../examples/fakturace.md)** moved `AuthContext.tsx` from 100 to 80. This file owns React authentication state. Login, Register and Layout invoke actions. App and Settings read state. The starting score of 50 plus 34 dependency points capped at 30 keeps it in Read closely.
- **jasper-ui #1477** accounts for 55 of the 73 net decrease in Read closely. Many components had three runtime imports and a spec file. Dropping the spec's eight points moves a score of 70 to 64. The only increase in that run was `src/app/service/debug.service.ts` from 56 to 88. The guard rule now places it at 73.
- **[bQuery #69](../examples/bquery.md)** kept the seven-line security export edit at 5. The file still has two direct callers and two re-exports. Only formatting changed.
- **Caller coverage** included 477 test references at zero points. Production references comprised 48 writes, 51 reads, 182 other calls, 1,583 other value imports, 99 re-exports and 87 type-only references. The names and syntax used by these rules can miss indirect effects.
- **Coverage limits** affected 16 TSX files in technologyadoptionbarriers.org where the grammar reported errors. These retained metadata and import scoring. Four renames kept rename scoring. 375 files were outside JS/TS. The other 874 had complete syntax comparisons.

## Earlier syntax comparison

[Adding syntax comparisons](syntax-score-changes.md) previously reduced the maximum scores from 12 to two. The original metadata scores are preserved [by PR head and filename](../tests/previous-scores.json). As a separate check, both versions of all eight formatting edits compiled to byte-identical JavaScript using esbuild with its TypeScript loader, ESM output and whitespace minification. The Action itself uses Tree-sitter and runs no code from the PR.

## Corrections after inspecting the results

- **cron-reminder and jasper-ui** put container and server configuration under test directories. A Dockerfile and Compose file now receive deployment priority, and an Nginx configuration stays out of Probably safe.
- **ngx-vest-forms** has a file named `debounce.token.ts`. The word “token” alone was a poor credential signal. The first syntax comparison distinguished two value imports and one re-export, bringing the score from 65 to 54.
- **bQuery** changed only seven lines in `src/security/index.ts`. The first engine overestimated this formatting edit. A 1,327-line test change remained in Skim.
- **bQuery, technologyadoptionbarriers.org and ngx-vest-forms** returned per-file line counts that did not add up to the PR total. Diffkite flags that discrepancy and keeps zero-count changes out of Probably safe except for pure renames. The reported line total uses GitHub’s PR totals.
- **jasper-ui** exceeded the comment budget. The job summary includes the longer ranking.

## Reproduce

Run `npm run validate` with a read-only `GITHUB_TOKEN` for the GitHub API. It checks the [pinned PR heads and sizes](../tests/prs.json), ranking coverage, graph results and comment size. It downloads source archives as data without executing them. Availability and network speed affect this run. Run `npm run validate -- --write` to refresh the file comparison and four example comments.

The baseline combines the [caller scores](../tests/caller-scores.json), [guard adjustment](../tests/guard-score-changes.json) and [filename adjustments](../tests/filename-score-changes.json), keyed by head SHA and filename. The validator checks all three Jasper interceptors, their registration, the debug guard, mocker’s constants and their two importers, its signer and controller, Fakturace’s provider and route middleware, and bQuery’s formatting edit. The offline suite uses `npm test` after building.

The [small example](../examples/instant-paste.md) and [larger example](../examples/bquery.md) are Markdown generated from real PR metadata. No comments were posted to these projects.

## Trial invitation draft

Would your team try Diffkite on one large agent-written PR? Before opening the guide, jot down the three files you would check first. Then compare your list with Diffkite’s top six. I’d especially like to hear which important file it ranked too low, which warning wasted time and whether the import map helped you find a caller you would have missed. You can run the preview locally without posting a comment or enabling model summaries.
