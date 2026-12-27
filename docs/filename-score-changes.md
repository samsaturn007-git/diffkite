# Authentication filenames and behavior across ten pull requests

This run provides the baseline for the [security-sensitive constants comparison](score-changes.md).

The [previous run](guard-score-changes.md) combines the [caller scores](../tests/caller-scores.json) with the [guard adjustment](../tests/guard-score-changes.json). This run uses authentication names as fallbacks and recognizes changes to registered HTTP interceptors and authentication middleware. Each arrow shows the file count before and after. Lower, higher and same count individual scores.

| PR | Files | Read closely | Skim | Probably safe | Lower | Higher | Same |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [bQuery/bQuery #69](https://github.com/bQuery/bQuery/pull/69) | 105 | 9 → 9 | 88 → 88 | 8 → 8 | 0 | 0 | 105 |
| [martins-vds/cron-reminder #1](https://github.com/martins-vds/cron-reminder/pull/1) | 69 | 20 → 19 | 46 → 47 | 3 → 3 | 1 | 0 | 68 |
| [cjmalloy/jasper-ui #1477](https://github.com/cjmalloy/jasper-ui/pull/1477) | 549 | 109 → 110 | 418 → 417 | 22 → 22 | 4 | 4 | 541 |
| [clarkemoyer/technologyadoptionbarriers.org #1467](https://github.com/clarkemoyer/technologyadoptionbarriers.org/pull/1467) | 80 | 19 → 19 | 60 → 60 | 1 → 1 | 0 | 0 | 80 |
| [ngx-vest-forms/ngx-vest-forms #60](https://github.com/ngx-vest-forms/ngx-vest-forms/pull/60) | 195 | 36 → 36 | 129 → 129 | 30 → 30 | 0 | 0 | 195 |
| [dev-chat/mocker #202](https://github.com/dev-chat/mocker/pull/202) | 53 | 14 → 9 | 37 → 42 | 2 → 2 | 5 | 0 | 48 |
| [ivakalol/instant-paste #1](https://github.com/ivakalol/instant-paste/pull/1) | 30 | 5 → 5 | 21 → 21 | 4 → 4 | 0 | 0 | 30 |
| [TOPOSV/Fakturace #1](https://github.com/TOPOSV/Fakturace/pull/1) | 81 | 22 → 24 | 53 → 51 | 6 → 6 | 2 | 4 | 75 |
| [TechQuery/GitHub #2](https://github.com/TechQuery/GitHub/pull/2) | 58 | 16 → 16 | 41 → 41 | 1 → 1 | 0 | 0 | 58 |
| [microting/ng2-dragula #60](https://github.com/microting/ng2-dragula/pull/60) | 49 | 4 → 4 | 32 → 32 | 13 → 13 | 0 | 0 | 49 |
| **Total** | 1269 | 254 → 251 | 925 → 928 | 90 → 90 | 12 | 8 | 1249 |

17 files changed tiers. Both runs had 1 file scoring 100.

Every changed score appears below. See [validation](validation.md) for the interceptor comparison and [scoring](scoring.md) for the rules.

## bQuery/bQuery #69

Head `52a01fa` · 0 scores changed · 191 sources scanned · 232 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.


## martins-vds/cron-reminder #1

Head `4699608` · 1 score changed · 31 sources scanned · 16 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `apps/app/src/app/auth/callback.tsx` | 80 | 35 | -45 | Source code · Executable code changed |

## cjmalloy/jasper-ui #1477

Head `e9e15a9` · 8 scores changed · 643 sources scanned · 1890 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/app/component/login-popup/login-popup.component.ts` | 93 | 48 | -45 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/login/login.component.ts` | 93 | 48 | -45 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/main.ts` | 55 | 80 | +25 | Source code · Global HTTP interceptor registration changed · 100+ lines changed |
| `src/app/http/csrf.interceptor.ts` | 48 | 73 | +25 | Source code · Global HTTP interceptor registration changed · 1 value import · 1 test reference (0 points) |
| `src/app/http/rate-limit.interceptor.ts` | 48 | 73 | +25 | Source code · Global HTTP interceptor registration changed · 1 value import · 1 test reference (0 points) |
| `src/app/service/login.service.ts` | 95 | 70 | -25 | Source code · Executable code changed · 13 value imports · 1 test reference (0 points) |
| `src/app/http/auth.interceptor.ts` | 88 | 73 | -15 | Source code · Global HTTP interceptor registration changed · 1 value import · 2 test references (0 points) |
| `src/app/service/account.service.ts` | 85 | 95 | +10 | Source code · Authentication or signature enforcement · 100+ lines changed · 1 direct caller · 17 value imports · 3 test references (0 points) |

## clarkemoyer/technologyadoptionbarriers.org #1467

Head `f60f722` · 0 scores changed · 402 sources scanned · 14 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

> Could not compare syntax for 16 JS/TS files. Scored using the available metadata and imports.


## ngx-vest-forms/ngx-vest-forms #60

Head `4571164` · 0 scores changed · 117 sources scanned · 184 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.


## dev-chat/mocker #202

Head `63a805f` · 5 scores changed · 217 sources scanned · 24 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `packages/backend/src/auth/auth.const.ts` | 88 | 43 | -45 | Source code · Executable code changed · 1 value import |
| `packages/frontend/src/components/LoginPage.tsx` | 80 | 35 | -45 | Source code · Executable code changed |
| `packages/backend/src/shared/models/express/RequestWithAuthSession.ts` | 80 | 35 | -45 | Source code · 2 type-only imports |
| `packages/backend/src/shared/utils/session-token.model.ts` | 80 | 35 | -45 | Source code · 2 type-only imports |
| `packages/backend/src/shared/utils/session-token.const.ts` | 95 | 51 | -44 | Source code · Executable code changed · 2 value imports |

## ivakalol/instant-paste #1

Head `4adb0ee` · 0 scores changed · 12 sources scanned · 15 direct dependencies


## TOPOSV/Fakturace #1

Head `9701175` · 6 scores changed · 49 sources scanned · 98 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/routes/clients.ts` | 43 | 88 | +45 | Source code · Authentication or signature enforcement · 1 value import |
| `src/routes/invoices.ts` | 43 | 88 | +45 | Source code · Authentication or signature enforcement · 1 value import |
| `src/routes/transactions.ts` | 43 | 88 | +45 | Source code · Authentication or signature enforcement · 1 value import |
| `src/routes/stats.ts` | 43 | 88 | +45 | Source code · Authentication or signature enforcement · 1 value import |
| `client/src/components/Auth/Login.tsx` | 88 | 43 | -45 | Source code · Executable code changed · 1 value import |
| `client/src/components/Auth/Register.tsx` | 95 | 58 | -37 | Source code · Executable code changed · 100+ lines changed · 1 value import |

## TechQuery/GitHub #2

Head `c5b29a4` · 0 scores changed · 18 sources scanned · 31 direct dependencies


## microting/ng2-dragula #60

Head `8885071` · 0 scores changed · 53 sources scanned · 23 direct dependencies
