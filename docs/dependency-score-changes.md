# Dependency resolution across ten pull requests

The [previous run](score-changes.md) supplies the baseline. This comparison includes TypeScript path aliases and Python, Java and Go imports. Indirect dependencies do not contribute points. Each arrow shows file counts before and after. Lower, higher and same count individual scores.

| PR | Files | Read closely | Skim | Lower review priority | Lower | Higher | Same |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [bQuery/bQuery #69](https://github.com/bQuery/bQuery/pull/69) | 105 | 9 → 9 | 88 → 88 | 8 → 8 | 0 | 0 | 105 |
| [martins-vds/cron-reminder #1](https://github.com/martins-vds/cron-reminder/pull/1) | 69 | 19 → 19 | 47 → 47 | 3 → 3 | 0 | 0 | 69 |
| [cjmalloy/jasper-ui #1477](https://github.com/cjmalloy/jasper-ui/pull/1477) | 549 | 110 → 110 | 417 → 417 | 22 → 22 | 0 | 0 | 549 |
| [clarkemoyer/technologyadoptionbarriers.org #1467](https://github.com/clarkemoyer/technologyadoptionbarriers.org/pull/1467) | 80 | 19 → 19 | 60 → 60 | 1 → 1 | 0 | 2 | 78 |
| [ngx-vest-forms/ngx-vest-forms #60](https://github.com/ngx-vest-forms/ngx-vest-forms/pull/60) | 195 | 36 → 37 | 129 → 128 | 30 → 30 | 0 | 1 | 194 |
| [dev-chat/mocker #202](https://github.com/dev-chat/mocker/pull/202) | 53 | 10 → 10 | 41 → 41 | 2 → 2 | 0 | 0 | 53 |
| [ivakalol/instant-paste #1](https://github.com/ivakalol/instant-paste/pull/1) | 30 | 5 → 5 | 21 → 21 | 4 → 4 | 0 | 0 | 30 |
| [TOPOSV/Fakturace #1](https://github.com/TOPOSV/Fakturace/pull/1) | 81 | 24 → 24 | 51 → 51 | 6 → 6 | 0 | 0 | 81 |
| [TechQuery/GitHub #2](https://github.com/TechQuery/GitHub/pull/2) | 58 | 16 → 16 | 41 → 41 | 1 → 1 | 0 | 0 | 58 |
| [microting/ng2-dragula #60](https://github.com/microting/ng2-dragula/pull/60) | 49 | 4 → 4 | 32 → 32 | 13 → 13 | 0 | 0 | 49 |
| **Total** | 1269 | 252 → 253 | 927 → 926 | 90 → 90 | 0 | 3 | 1266 |

1 file changed tiers. Both runs had 1 file scoring 100.

Every changed score appears below. See [validation](validation.md) for the isolated tests and [scoring](scoring.md) for the rules.

## bQuery/bQuery #69

Head `52a01fa` · 0 scores changed · 191 sources scanned · 232 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.


## martins-vds/cron-reminder #1

Head `4699608` · 0 scores changed · 31 sources scanned · 16 direct dependencies


## cjmalloy/jasper-ui #1477

Head `e9e15a9` · 0 scores changed · 643 sources scanned · 1890 direct dependencies


## clarkemoyer/technologyadoptionbarriers.org #1467

Head `f60f722` · 2 scores changed · 451 sources scanned · 33 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

> Could not compare syntax for 16 JS/TS files. Scored using the available metadata and imports.

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/data/sidebar-navigation.ts` | 35 | 45 | +10 | Source code · Executable code changed · No line counts reported · 1 direct caller |
| `src/components/sidebar/sidebar-context.tsx` | 53 | 55 | +2 | Source code · Executable code changed · No line counts reported · 1 direct caller · 1 read-only consumer · 1 value import · 3 test references (0 points) |

## ngx-vest-forms/ngx-vest-forms #60

Head `4571164` · 1 score changed · 117 sources scanned · 203 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `projects/ngx-vest-forms/src/public-api.ts` | 50 | 80 | +30 | Source code · 100+ lines changed · 5 direct callers · 1 state-changing caller · 11 value imports · 3 type-only imports · 4 test references (0 points) |

## dev-chat/mocker #202

Head `63a805f` · 0 scores changed · 217 sources scanned · 24 direct dependencies


## ivakalol/instant-paste #1

Head `4adb0ee` · 0 scores changed · 12 sources scanned · 15 direct dependencies


## TOPOSV/Fakturace #1

Head `9701175` · 0 scores changed · 49 sources scanned · 98 direct dependencies


## TechQuery/GitHub #2

Head `c5b29a4` · 0 scores changed · 18 sources scanned · 31 direct dependencies


## microting/ng2-dragula #60

Head `8885071` · 0 scores changed · 53 sources scanned · 23 direct dependencies
