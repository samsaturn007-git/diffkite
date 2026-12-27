# Earlier comparison of caller and test weights

This run produced the [baseline scores](../tests/caller-scores.json) for the [authentication guard comparison](guard-score-changes.md).

The [previous engine](../tests/semantic-scores.json) already compared syntax trees. This run adds test separation, authentication roles and operation-aware caller weights. Each arrow compares the file counts in a tier. Lower, higher and same count individual scores, including changes within a tier.

| PR | Files | Read closely | Skim | Probably safe | Lower | Higher | Same |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [bQuery/bQuery #69](https://github.com/bQuery/bQuery/pull/69) | 105 | 16 → 9 | 81 → 88 | 8 → 8 | 31 | 0 | 74 |
| [martins-vds/cron-reminder #1](https://github.com/martins-vds/cron-reminder/pull/1) | 69 | 21 → 20 | 45 → 46 | 3 → 3 | 4 | 0 | 65 |
| [cjmalloy/jasper-ui #1477](https://github.com/cjmalloy/jasper-ui/pull/1477) | 549 | 164 → 109 | 363 → 418 | 22 → 22 | 144 | 1 | 404 |
| [clarkemoyer/technologyadoptionbarriers.org #1467](https://github.com/clarkemoyer/technologyadoptionbarriers.org/pull/1467) | 80 | 20 → 19 | 59 → 60 | 1 → 1 | 6 | 0 | 74 |
| [ngx-vest-forms/ngx-vest-forms #60](https://github.com/ngx-vest-forms/ngx-vest-forms/pull/60) | 195 | 42 → 36 | 123 → 129 | 30 → 30 | 17 | 0 | 178 |
| [dev-chat/mocker #202](https://github.com/dev-chat/mocker/pull/202) | 53 | 15 → 14 | 36 → 37 | 2 → 2 | 4 | 0 | 49 |
| [ivakalol/instant-paste #1](https://github.com/ivakalol/instant-paste/pull/1) | 30 | 5 → 5 | 21 → 21 | 4 → 4 | 0 | 0 | 30 |
| [TOPOSV/Fakturace #1](https://github.com/TOPOSV/Fakturace/pull/1) | 81 | 22 → 22 | 53 → 53 | 6 → 6 | 3 | 0 | 78 |
| [TechQuery/GitHub #2](https://github.com/TechQuery/GitHub/pull/2) | 58 | 16 → 16 | 41 → 41 | 1 → 1 | 0 | 0 | 58 |
| [microting/ng2-dragula #60](https://github.com/microting/ng2-dragula/pull/60) | 49 | 6 → 4 | 30 → 32 | 13 → 13 | 3 | 0 | 46 |
| **Total** | 1269 | 327 → 254 | 852 → 925 | 90 → 90 | 212 | 1 | 1056 |

75 files changed tiers. The number of files scoring 100 went from 2 to 1.

## The two previous maximum scores

Production dependencies contribute at most 30 points per target. Tests contribute zero.

### [packages/backend/src/shared/utils/session-token.ts](../examples/mocker.md)

**100 → 100** · Access, security or payment path · Authentication or signature enforcement · 2 direct callers · 2 test references (0 points)

| Importer | Usage | Points before cap |
| --- | --- | ---: |
| `packages/backend/src/auth/auth.controller.ts` | call | 10 |
| `packages/backend/src/shared/middleware/authMiddleware.spec.ts` | test | 0 |
| `packages/backend/src/shared/middleware/authMiddleware.ts` | call | 10 |
| `packages/backend/src/shared/utils/session-token.spec.ts` | test | 0 |

### [client/src/contexts/AuthContext.tsx](../examples/fakturace.md)

**100 → 80** · Client authentication state · Executable code changed · 3 state-changing callers · 2 read-only consumers

| Importer | Usage | Points before cap |
| --- | --- | ---: |
| `client/src/App.tsx` | read | 2 |
| `client/src/components/Auth/Login.tsx` | write | 10 |
| `client/src/components/Auth/Register.tsx` | write | 10 |
| `client/src/components/Layout/Layout.tsx` | write | 10 |
| `client/src/components/Settings/Settings.tsx` | read | 2 |

The tables below list every changed score, ordered by the size of the change. See the [scoring rules](scoring.md) for thresholds and limitations.

## bQuery/bQuery #69

Head `52a01fa` · 31 scores changed · 191 sources scanned · 232 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/full.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 4 test references (0 points) |
| `src/index.ts` | 65 | 35 | -30 | Source code · 4 test references (0 points) |
| `src/router/constraints.ts` | 80 | 56 | -24 | Source code · Executable code changed · 100+ lines changed · 3 read-only consumers · 1 test reference (0 points) |
| `src/store/index.ts` | 65 | 43 | -22 | Source code · 1 read-only consumer · 2 re-exports · 2 test references (0 points) |
| `src/dnd/draggable.ts` | 73 | 55 | -18 | Source code · Executable code changed · 100+ lines changed · 1 read-only consumer · 1 re-export · 1 test reference (0 points) |
| `src/router/path-pattern.ts` | 55 | 39 | -16 | Source code · Executable code changed · 2 read-only consumers |
| `src/component/index.ts` | 65 | 51 | -14 | Source code · 1 state-changing caller · 2 re-exports · 3 test references (0 points) |
| `src/router/match.ts` | 75 | 65 | -10 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 test reference (0 points) |
| `src/dnd/sortable.ts` | 63 | 53 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `src/dnd/droppable.ts` | 63 | 53 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `src/media/device-sensors.ts` | 63 | 53 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `src/media/geolocation.ts` | 63 | 53 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `src/media/network.ts` | 63 | 53 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `src/media/battery.ts` | 63 | 53 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `src/media/breakpoints.ts` | 63 | 53 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `src/view/process.ts` | 60 | 50 | -10 | Source code · Executable code changed · 1 direct caller · 1 test reference (0 points) |
| `src/ssr/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/a11y/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/i18n/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/forms/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/devtools/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/testing/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/plugin/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/router/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/motion/index.ts` | 51 | 41 | -10 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/media/media-query.ts` | 48 | 38 | -10 | Source code · Executable code changed · 1 re-export · 1 test reference (0 points) |
| `src/media/viewport.ts` | 48 | 38 | -10 | Source code · Executable code changed · 1 re-export · 1 test reference (0 points) |
| `src/media/clipboard.ts` | 48 | 38 | -10 | Source code · Executable code changed · 1 re-export · 1 test reference (0 points) |
| `src/view/custom-directives.ts` | 55 | 47 | -8 | Source code · Executable code changed · 1 state-changing caller · 1 read-only consumer |
| `src/media/index.ts` | 49 | 41 | -8 | Source code · 2 re-exports · 1 test reference (0 points) |
| `src/core/element.ts` | 70 | 63 | -7 | Source code · Executable code changed · 2 direct callers · 1 re-export · 1 test reference (0 points) |

## martins-vds/cron-reminder #1

Head `4699608` · 4 scores changed · 31 sources scanned · 16 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `packages/domain/src/index.ts` | 70 | 50 | -20 | Source code · Executable code changed · 100+ lines changed · 2 test references (0 points) |
| `packages/infrastructure/src/index.ts` | 75 | 65 | -10 | Source code · Executable code changed · 500+ lines changed · 1 test reference (0 points) |
| `packages/application/src/index.ts` | 60 | 50 | -10 | Source code · Executable code changed · 100+ lines changed · 1 test reference (0 points) |
| `packages/localization/src/index.ts` | 60 | 50 | -10 | Source code · Executable code changed · 100+ lines changed · 1 test reference (0 points) |

## cjmalloy/jasper-ui #1477

Head `e9e15a9` · 145 scores changed · 643 sources scanned · 1890 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/app/service/debug.service.ts` | 56 | 88 | +32 | Source code · Authentication or signature enforcement · 1 value import · 1 test reference (0 points) |
| `e2e/setup.ts` | 60 | 30 | -30 | Test coverage · Executable code changed · Existing test lines changed · 39 test references (0 points) |
| `src/app/formly/formly.config.ts` | 95 | 75 | -20 | Source code · Executable code changed · 500+ lines changed · 1 direct caller · 11 test references (0 points) |
| `src/app/store/video.ts` | 70 | 50 | -20 | Source code · Executable code changed · 1 direct caller · 2 test references (0 points) |
| `src/app/component/grid/grid-cell/grid-cell.component.ts` | 66 | 48 | -18 | Source code · Executable code changed · 1 value import · 2 test references (0 points) |
| `src/app/pipe/safe.pipe.ts` | 58 | 40 | -18 | Source code · Executable code changed · 2 test references (0 points) |
| `src/app/component/kanban/kanban.component.ts` | 79 | 63 | -16 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 type-only import · 2 test references (0 points) |
| `src/app/service/video.service.ts` | 64 | 48 | -16 | Source code · Executable code changed · 1 value import · 2 test references (0 points) |
| `src/app/form/links/links.component.ts` | 70 | 56 | -14 | Source code · Executable code changed · 1 direct caller · 3 read-only consumers · 2 test references (0 points) |
| `src/app/service/embed.service.ts` | 70 | 56 | -14 | Source code · Executable code changed · 2 value imports · 3 test references (0 points) |
| `src/environments/environment.ts` | 70 | 56 | -14 | Source code · Executable code changed · 8 read-only consumers |
| `src/app/service/clock.service.ts` | 51 | 37 | -14 | Source code · Executable code changed · 1 read-only consumer · 1 test reference (0 points) |
| `src/app/store/account.ts` | 83 | 73 | -10 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 value import · 1 test reference (0 points) |
| `src/app/component/map/map.component.ts` | 81 | 71 | -10 | Source code · Executable code changed · 100+ lines changed · 2 value imports · 1 test reference (0 points) |
| `src/app/store/graph.ts` | 75 | 65 | -10 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 test reference (0 points) |
| `src/app/directive/resize.directive.ts` | 73 | 63 | -10 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/directive/image.directive.ts` | 73 | 63 | -10 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/pipe/tag-preview.pipe.ts` | 66 | 56 | -10 | Source code · Executable code changed · 2 value imports · 1 test reference (0 points) |
| `src/app/util/markdown.ts` | 65 | 55 | -10 | Source code · 1 direct caller · 1 state-changing caller · 1 test reference (0 points) |
| `src/app/app.routes.ts` | 63 | 53 | -10 | Source code · File moved · 1 value import · 1 test reference (0 points) |
| `src/app/formly/tag.type.ts` | 58 | 48 | -10 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/formly/list.type.ts` | 58 | 48 | -10 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/backgammon/backgammon.component.ts` | 86 | 78 | -8 | Source code · Executable code changed · 500+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/blog/blog-entry/blog-entry.component.ts` | 86 | 78 | -8 | Source code · Executable code changed · 500+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/form/user/user.component.ts` | 83 | 75 | -8 | Source code · Executable code changed · 100+ lines changed · 2 state-changing callers · 1 test reference (0 points) |
| `src/app/component/chat/chat.component.ts` | 79 | 71 | -8 | Source code · Executable code changed · 100+ lines changed · 2 value imports · 1 test reference (0 points) |
| `src/app/component/user/user.component.ts` | 79 | 71 | -8 | Source code · Executable code changed · 100+ lines changed · 2 value imports · 1 test reference (0 points) |
| `src/app/component/plugin/plugin.component.ts` | 79 | 71 | -8 | Source code · Executable code changed · 100+ lines changed · 2 value imports · 1 test reference (0 points) |
| `src/app/component/template/template.component.ts` | 79 | 71 | -8 | Source code · Executable code changed · 100+ lines changed · 2 value imports · 1 test reference (0 points) |
| `src/app/form/plugins/gen/gen.component.ts` | 79 | 71 | -8 | Source code · Executable code changed · 100+ lines changed · 2 value imports · 1 test reference (0 points) |
| `src/app/component/filter/filter.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/kanban/kanban-column/kanban-column.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/kanban/kanban-card/kanban-card.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/notebook/note/note.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/submit/web/web.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/formly/bookmark.type.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/submit/text/text.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/graph/force-directed/force-directed.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/chat/chat-entry/chat-entry.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/submit/dm/dm.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/bulk/bulk.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/folder/file/file.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/submit/submit.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/thread/thread.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/submit/upload/upload.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ext/ext.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/notebook/notebook.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/ref.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/summary/summary.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/folder/folder.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/setup/setup.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/user/user.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/comment/comment-edit/comment-edit.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/backup/backup.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/app.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/tag/tag.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/formly/query.type.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/grid/grid.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/blog/blog.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/chat/chat-video/chat-video.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/backup/backup.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/submit/invoice/invoice.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/tags/tags.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/home/home.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/comments/comments.component.ts` | 71 | 63 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| `src/app/formly/location-picker.ts` | 70 | 62 | -8 | Source code · Executable code changed · 1 direct caller · 1 state-changing caller · 1 read-only consumer · 1 test reference (0 points) |
| `src/app/form/admin-config/admin-config.component.ts` | 64 | 56 | -8 | Source code · Executable code changed · 2 value imports · 1 test reference (0 points) |
| `src/app/component/comment/thread-summary/thread-summary.component.ts` | 64 | 56 | -8 | Source code · Executable code changed · 2 value imports · 1 test reference (0 points) |
| `src/app/service/upload-cache.service.ts` | 64 | 56 | -8 | Source code · Executable code changed · 2 value imports · 1 test reference (0 points) |
| `src/app/service/api/origin.service.ts` | 64 | 56 | -8 | Source code · Executable code changed · 2 value imports · 1 test reference (0 points) |
| `src/app/util/graph.ts` | 63 | 55 | -8 | Source code · 2 direct callers · 1 test reference (0 points) |
| `src/app/form/plugin/plugin.component.ts` | 58 | 50 | -8 | Source code · Executable code changed · 1 direct caller · 1 test reference (0 points) |
| `src/app/form/template/template.component.ts` | 58 | 50 | -8 | Source code · Executable code changed · 1 direct caller · 1 test reference (0 points) |
| `src/app/form/themes/themes.component.ts` | 58 | 50 | -8 | Source code · Executable code changed · 1 direct caller · 1 test reference (0 points) |
| `src/app/page/inbox/unread/unread.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/errors/errors.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/alts/alts.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/sort/sort.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/todo/item/item.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/sources/sources.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/responses/responses.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/ref/ref.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/playlist/playlist.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/http/csrf.interceptor.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/user/user.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/inbox/ref/ref.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/debug/debug.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/me/me.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/subscription-bar/subscription-bar.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/action/inline-plugin/inline-plugin.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/inbox/all/all.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/inbox/modlist/modlist.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/ref/versions/versions.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/select-template/select-template.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/inbox/reports/reports.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/user/user-list/user-list.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/http/rate-limit.interceptor.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/inbox/alarms/alarms.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/inbox/dms/dms.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/inbox/sent/sent.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/list-editor/list-editor.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/template/template.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/plugin/plugin.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/user-tag-selector/user-tag-selector.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/form/code/code.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/search/search.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/action/inline-select/inline-select.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/local/local.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/ext/ext-list/ext-list.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/template/template-list/template-list.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/folder/subfolder/subfolder.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/plugin/plugin-list/plugin-list.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/inbox/inbox.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/settings.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/qr/qr.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/help-popup/help-popup.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/service/api/oembed.service.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/embed-placeholder/embed-placeholder.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/service/api/graph.service.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/backup/backup-list/backup-list.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/mod/mod.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/service/pwa.service.ts` | 48 | 40 | -8 | Source code · Executable code changed · 1 test reference (0 points) |
| `src/app/http/auth.interceptor.ts` | 95 | 88 | -7 | Access, security or payment path · Authentication or signature enforcement · 1 value import · 2 test references (0 points) |
| `src/app/component/comment/comment.component.ts` | 85 | 79 | -6 | Source code · Executable code changed · 100+ lines changed · 3 value imports · 1 test reference (0 points) |
| `src/app/component/chess/chess.component.ts` | 85 | 79 | -6 | Source code · Executable code changed · 100+ lines changed · 3 value imports · 1 test reference (0 points) |
| `src/app/component/action/action-list/action-list.component.ts` | 85 | 79 | -6 | Source code · Executable code changed · 100+ lines changed · 3 value imports · 1 test reference (0 points) |
| `src/app/component/todo/todo.component.ts` | 85 | 79 | -6 | Source code · Executable code changed · 100+ lines changed · 3 value imports · 1 test reference (0 points) |
| `src/app/component/query/query.component.ts` | 85 | 79 | -6 | Source code · Executable code changed · 100+ lines changed · 3 value imports · 1 test reference (0 points) |
| `src/app/component/comment/comment-thread/comment-thread.component.ts` | 85 | 79 | -6 | Source code · Executable code changed · 100+ lines changed · 3 value imports · 1 test reference (0 points) |
| `src/app/store/ext.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/component/settings/settings.component.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/form/json/json.component.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/formly/audio-upload/audio-upload.component.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/formly/image-upload/image-upload.component.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/formly/pdf-upload/pdf-upload.component.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/formly/video-upload/video-upload.component.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/service/api/scrape.service.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/service/api/backup.service.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 1 test reference (0 points) |
| `src/app/service/geocode.service.ts` | 70 | 64 | -6 | Source code · Executable code changed · 3 value imports · 2 test references (0 points) |
| `src/app/store/origin.ts` | 70 | 66 | -4 | Source code · Executable code changed · 1 direct caller · 2 value imports · 1 test reference (0 points) |
| `src/app/store/bus.ts` | 70 | 66 | -4 | Source code · Executable code changed · 1 direct caller · 2 value imports · 3 test references (0 points) |
| `src/app/component/action/inline-password/inline-password.component.ts` | 95 | 93 | -2 | Access, security or payment path · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/settings/password/password.component.ts` | 95 | 93 | -2 | Access, security or payment path · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/component/login-popup/login-popup.component.ts` | 95 | 93 | -2 | Access, security or payment path · Executable code changed · 1 value import · 1 test reference (0 points) |
| `src/app/page/login/login.component.ts` | 95 | 93 | -2 | Access, security or payment path · Executable code changed · 1 value import · 1 test reference (0 points) |

## clarkemoyer/technologyadoptionbarriers.org #1467

Head `f60f722` · 6 scores changed · 402 sources scanned · 14 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

> Could not compare syntax for 16 JS/TS files. Scored using the available metadata and imports.

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `tests/utils/escape-regexp.ts` | 55 | 35 | -20 | Test coverage · Executable code changed · No line counts reported · 2 test references (0 points) |
| `tests/utils/seed-cookie-consent.ts` | 55 | 35 | -20 | Test coverage · Executable code changed · No line counts reported · 2 test references (0 points) |
| `src/components/sidebar/sidebar-context.tsx` | 65 | 53 | -12 | Source code · Executable code changed · No line counts reported · 1 direct caller · 1 value import · 3 test references (0 points) |
| `scripts/generate-search-index.ts` | 50 | 40 | -10 | Source code · Executable code changed · 1 test reference (0 points) |
| `src/components/header/index.tsx` | 56 | 48 | -8 | Source code · Executable code changed · No line counts reported · 1 value import · 1 test reference (0 points) |
| `src/components/sidebar/index.tsx` | 51 | 43 | -8 | Source code · Executable code changed · No line counts reported · 1 value import · 1 test reference (0 points) |

## ngx-vest-forms/ngx-vest-forms #60

Head `4571164` · 17 scores changed · 117 sources scanned · 184 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `e2e/helpers/form-helpers.ts` | 65 | 35 | -30 | Test coverage · Executable code changed · 100+ lines changed · 9 test references (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/deep-partial.ts` | 51 | 35 | -16 | Source code · 1 type-only import · 3 test references (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/form-utils.ts` | 85 | 72 | -13 | Source code · Executable code changed · 100+ lines changed · 1 state-changing caller · 2 read-only consumers · 1 re-export · 2 test references (0 points) |
| `projects/ngx-vest-forms/src/lib/testing/simple-form.ts` | 64 | 52 | -12 | Source code · Executable code changed · 2 read-only consumers · 1 value import |
| `projects/ngx-vest-forms/src/lib/utils/shape-validation.ts` | 78 | 68 | -10 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export · 1 test reference (0 points) |
| `projects/examples/src/app/validations/purchase.validations.ts` | 75 | 65 | -10 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/field-path.utils.ts` | 73 | 63 | -10 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/array-to-object.ts` | 68 | 58 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/validation-config-builder.ts` | 63 | 53 | -10 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/field-clearing.ts` | 63 | 53 | -10 | Source code · Executable code changed · 1 state-changing caller · 1 re-export · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/equality.ts` | 58 | 48 | -10 | Source code · 1 direct caller · 1 re-export · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/form-state.utils.ts` | 56 | 46 | -10 | Source code · Executable code changed · 1 value import · 1 re-export · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/directives/form-error-control.directive.ts` | 69 | 61 | -8 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 re-export · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/directives/form-control-state.directive.ts` | 67 | 59 | -8 | Source code · Executable code changed · 2 value imports · 1 re-export · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/utils/deep-required.ts` | 66 | 58 | -8 | Source code · 100+ lines changed · 1 value import · 1 type-only import · 1 test reference (0 points) |
| `projects/examples/src/app/components/ui/phonenumbers/phonenumbers.component.ts` | 56 | 48 | -8 | Source code · Executable code changed · No line counts reported · 1 value import · 1 test reference (0 points) |
| `projects/ngx-vest-forms/src/lib/tokens/debounce.token.ts` | 54 | 46 | -8 | Source code · Executable code changed · 1 value import · 1 re-export · 1 test reference (0 points) |

## dev-chat/mocker #202

Head `63a805f` · 4 scores changed · 217 sources scanned · 24 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `packages/frontend/src/hooks/useAuth.ts` | 80 | 50 | -30 | Client authentication state · Executable code changed |
| `packages/backend/src/search/search.persistence.service.ts` | 55 | 45 | -10 | Source code · Executable code changed · 1 direct caller · 1 test reference (0 points) |
| `packages/backend/src/search/search.controller.ts` | 51 | 43 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| `packages/backend/src/shared/middleware/authMiddleware.ts` | 95 | 88 | -7 | Access, security or payment path · Authentication or signature enforcement · 1 value import · 1 test reference (0 points) |

## ivakalol/instant-paste #1

Head `4adb0ee` · 0 scores changed · 12 sources scanned · 15 direct dependencies


## TOPOSV/Fakturace #1

Head `9701175` · 3 scores changed · 49 sources scanned · 98 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `client/src/contexts/AuthContext.tsx` | 100 | 80 | -20 | Client authentication state · Executable code changed · 3 state-changing callers · 2 read-only consumers |
| `client/src/contexts/ThemeContext.tsx` | 53 | 45 | -8 | Source code · Executable code changed · 1 read-only consumer · 1 value import |
| `client/src/App.tsx` | 51 | 43 | -8 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |

## TechQuery/GitHub #2

Head `c5b29a4` · 0 scores changed · 18 sources scanned · 31 direct dependencies


## microting/ng2-dragula #60

Head `8885071` · 3 scores changed · 53 sources scanned · 23 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `libs/ng2-dragula/src/MockDrake.ts` | 70 | 43 | -27 | Source code · Executable code changed · 1 re-export · 3 test references (0 points) |
| `libs/ng2-dragula/src/components/dragula.directive.ts` | 67 | 51 | -16 | Source code · Executable code changed · 1 value import · 1 re-export · 2 test references (0 points) |
| `libs/ng2-dragula/src/spec/test-host.component.ts` | 38 | 30 | -8 | Test coverage · Executable code changed · Existing test lines changed · 1 test reference (0 points) |
