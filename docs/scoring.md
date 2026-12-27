# How to read Diffkite

The score estimates where to spend review time. It cannot tell whether a change is correct, detect AI authorship or authorize a merge. Diffkite runs on all PR authors.

| Priority | Score | Suggested check |
| --- | ---: | --- |
| Read closely | 65–100 | Check behavior, callers and tests against the intended change. |
| Skim | 25–64 | Check interfaces, configuration and the assumptions behind nearby edits. |
| Lower review priority | 0–24 | Spot-check formatting, documentation and small test additions. |

## Calculation

Choose the first matching baseline below. A rename takes the higher baseline of the two paths. The [rules](../src/risk.ts) list the exact filename patterns.

| File | Starting score |
| --- | ---: |
| CI, review settings, agent instructions, containers, secrets, SQL, migrations and dependency manifests | 75 |
| Dependency lockfile | 50 |
| Markdown, reStructuredText or AsciiDoc | 5 |
| Tests for a sensitive path or other tests | 30 or 20 |
| Styles | 25 |
| Client authentication state with a recognized context or state binding | 50 |
| Dedicated security and payment paths, including password, permission, billing and cryptography files | 80 |
| Authentication name when syntax comparison is unavailable | 80 |
| Recognized source code | 35 |
| Other files | 30 |

### What changed in the file

For JavaScript and TypeScript, Diffkite compares the head with the PR’s merge base. It reads complete files even if GitHub omits the patch. A new file is compared with an empty file. The reverse applies to deletions.

- **Formatting only** scores 5. Both versions must parse without errors. Diffkite compares the ordered tree structure, operators, identifiers, literal values and comments. Layout and a trailing comma in a named import or export list can differ. Line-sensitive directives, identical source text, moves and unavailable source cannot earn this reduction. A repository-configured sensitive match still scores 90.
- **Executable code** adds 5 on modified non-test files when the syntax of conditions, calls, assignments, initializers or similar expressions changes. Changes to a recognized security-related call, such as adding or removing `sanitizeHtml()`, set a floor of 80 outside tests.
- **Client authentication state** starts at 50 for executable edits that bind a recognizable authentication name to `createContext`, `useState` or `useReducer`. Reading `useAuth()` alongside unrelated form state is insufficient. Independent protections for paths such as billing or passwords and explicit sensitive rules still apply.
- A custom sensitive match raises the starting score to at least 90. Ordinary tests with deleted lines gain 10 unless the whole file was removed. Add 30 for a removal or 10 for a rename. A zero line count on other changes sets a floor of 35.
- Add 15 for 100–499 lines added plus deleted, or 30 for 500 or more. Documentation and lockfiles skip this step.

### Authentication and signing

Broad path terms such as `auth`, `authz`, `login`, `oauth` and `session` provide an 80-point fallback for missing, unsupported or invalid source and renames. When both sides can be compared, the code determines the score. For example, editing a label in `login.ts` normally scores 35 + 5. New source files start at 35 without the modification bonus. Explicit sensitive globs, dedicated security and payment rules, and test classification still apply.

[The detector](../src/edits.ts) compares recognized operations in both versions. It applies the first matching row to non-test files before size and dependency points. These floors already account for the executable edit.

| Edit | Floor | Example |
| --- | ---: | --- |
| Direct enforcement | 80 | Add or remove a check, change a signing argument or directly negate a verification result. |
| Global HTTP interceptor registration | 65 | Change the Angular HTTP chain or migrate a registered interceptor from a class to a function. |
| Guard controlling an unchanged operation | 65 | Change the condition under which a helper signs a token. |
| Constant used for authentication | 65 | Change the duration used in a token’s expiration claim or the offset used to extract a Bearer token. |
| Other executable change in the module | 40 | Switch to dependency injection while keeping the signing calls and their guards intact. |

Direct enforcement includes token creation such as `createSessionToken()`, signing and verification, paired `createHmac` and `timingSafeEqual`, and sign-in checks that explicitly throw or return false. It also covers attaching or removing recognized authentication middleware such as `router.use(authenticateToken)`. The route comparison checks the receiver, verb, literal path and middleware position. Changing a handler name alone leaves that evidence unchanged.

[Angular registration detection](../src/interceptors.ts) compares ordered provider lists in `bootstrapApplication` and typed `ApplicationConfig` objects. It follows named Angular HTTP imports, including aliases, through `HTTP_INTERCEPTORS` and `provideHttpClient(withInterceptors([...]))`. Both the registration file and executable edits to the affected relative imports get the floor. The existing importer points apply once. An unchanged chain, a test provider or a component-local provider adds no registration priority. Computed lists, re-exports, namespace imports and dynamic provider factories can be missed.

[Guard detection](../src/guards.ts) follows named functions and `this.method()` calls within the file. It compares the conditions and branches leading to a recognized operation, including short circuits and simple early returns or throws. An unrelated `if` in the same function does not qualify. Direct changes to sanitizers keep the separate security-call rule. Client authentication state retains its own baseline when there is no direct enforcement or guard edit.

[Constant detection](../src/constants.ts) compares the initializer of each top-level `export const` separately. It follows direct, named value imports from relative paths in the PR head, including aliases and unchanged production importers. It recognizes an `exp` timestamp calculated with `Date.now()`, an `exp` or `expiresIn` option passed to a recognized signer, and a starting offset for `slice` or `substring` on an authorization header or a value checked for a Bearer prefix.

The floor applies once per file. Normal importer points still apply once per importer. An unchanged sibling export, a test, a type-only reference or a UI timer cannot establish security-sensitive use. The [mocker example](validation.md) scores 65 + 8 + 8 = 81.

These checks use syntax. They can miss values passed through helpers, re-exports, namespace imports, local calculations and uses removed from the head. Complex shadowing can lead to extra matches. [The Jasper example](validation.md) shows how isolating the edits affects the score.

### Who uses it

Each importing file contributes once per changed target. Diffkite prefers observed operations over a generic import. A write takes precedence over an ordinary call, which takes precedence over a read. Dependency points are capped at 30 in total.

| Relationship | Points per file | Evidence |
| --- | ---: | --- |
| Test reference | 0 | Any operation in a recognized test path such as `__tests__/`, `e2e/`, `*.spec.ts` or `*.test.tsx` |
| State-changing caller | 10 | A property write or an invoked action such as `setUser`, `login`, `register` or `logout` |
| Other direct caller | 10 | A call or construction uses an imported binding, including aliases and namespace members |
| Read-only consumer | 2 | A property read, a getter like `getUser()` or a hook result such as `const { user } = useAuth()` |
| Other value import | 8 | A regular import, side-effect import, static-string `require()` or dynamic `import()` |
| Re-export | 3, up to 9 total | The importing file forwards exports from the changed module |
| Explicit type-only reference | 0 | An import or re-export declared with `type` |

A **100** requires a direct enforcement edit, a changed security-related call or ordinary logic on a protected path, plus at least two production callers classified as calls or writes. Guard edits, interceptor registrations, authentication constants, other edits in authentication modules and client state edits stop at 95. Break ties by changed lines, then path. The formatting rule overrides these additions.

In [mocker](../examples/mocker.md), the session signer and verifier starts at 80 and gains 20 for two production callers. Both tests remain visible at zero points. In [Fakturace](../examples/fakturace.md), the provider starts at 50. Three invoked actions and two readers produce 34 dependency points, capped at 30, for a score of 80.

For example, [bQuery’s security export](../examples/bquery.md) has two direct callers and two re-exports. Its syntax was unchanged, so it scores 5. A direct change to a recognized permission check in the same file would start at 80, gain 26 for those relationships and reach the cap of 100.

## Coverage

- The Action reads `.diffkite.json` from the **base** SHA. Use up to 100 case-sensitive, root-relative patterns with `*`, `?` or `**`. Dotfiles match. Negation and leading slashes are invalid. Each pattern can have up to 256 characters. The file limit is 32 KiB. Invalid configuration produces a warning and built-in scores.
- GitHub’s [files endpoint](https://docs.github.com/en/rest/pulls/pulls#list-pull-requests-files) returns up to 3,000 files. Diffkite reports incomplete lists and inconsistent line totals. The single comment reserves 50,000 bytes for rows. The job summary reserves 930,000. Both report omitted rows.
- The import scan reads a head archive when a JavaScript, TypeScript, Python, Java or Go file changed. It uses Tree-sitter to resolve relative imports, re-exports, static-string `require()` and `import()`, directory indexes and common TypeScript extension substitutions. Call detection matches local names syntactically. Shadowed names can overcount calls, and indirect calls can be missed. A caller may use an unchanged export from the same module. Root tsconfig.json and jsconfig.json support baseUrl and simple paths mappings, including JSON comments and trailing commas. Inherited settings, nested package configs and computed imports can be missed. CLI reports include one shortest indirect route per upstream file. Only direct imports affect scoring.
- Python recognizes relative imports and repository-root or src modules. Java uses package declarations and explicit class imports. Go uses the root go.mod module and counts imported package files conservatively. These three languages use syntax for import detection only. Wildcards, implicit package references, build constraints and runtime resolution can change actual behavior.
- For JS/TS, Diffkite flags named imports that still refer to an export removed by a change. A star re-export, default or namespace import, rename or failed parse can leave a gap. Treat a warning as a lead for a type check. It does not change dependency points.
- Per archive, the limits are 4,000 sources, 256 KiB per file, 24 MiB combined source, 256 MiB of archive entry data and a 90-second download timeout. Only changed candidates are retained from the merge base. Tree comparisons also limit nesting and token counts. Missing or invalid trees fall back to metadata and available imports. Dependency folders named `node_modules` and `.min.js` files are excluded. A partial scan or failed download leaves the file ranking available with a warning.
- Operation labels are estimates from syntax and naming conventions. A hook result is followed through one local binding, including renamed destructured actions. A passed callback can be missed, and methods can have unexpected side effects. Unrecognized test locations count as production. No PR code is executed.
- The diagram samples up to 12 nodes and 14 arrows. Dotted edges mark tests, type references and re-exports. Direct calls, reads and writes are labeled. Orange marks the top tier, blue marks other changes and dashed gray marks unchanged importers. Without matching imports, the diagram lists up to six top files. A renamed or removed path can still appear through an unresolved old reference.
- The summary is optional and cannot change scores. Only a bounded set of file metadata and built-in reasons is sent, with `store: false`. Custom globs, source, descriptions and diffs are excluded. Model output is untrusted plain text.

Keep the write-enabled workflow separate from builds and tests. See [GitHub’s event security guidance](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request_target).
