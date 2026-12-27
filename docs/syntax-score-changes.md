# Earlier comparison of metadata and syntax scoring

This is the historical comparison from before Diffkite separated test references and classified authentication roles. See the [caller and test comparison](caller-score-changes.md) for the next run on the same PRs.

Each arrow compares the previous and current number of files in a tier. Lower, higher and same count individual score changes, including changes within a tier.

| PR | Files | Read closely | Skim | Probably safe | Lower | Higher | Same |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [bQuery/bQuery #69](https://github.com/bQuery/bQuery/pull/69) | 105 | 37 → 16 | 64 → 81 | 4 → 8 | 50 | 26 | 29 |
| [martins-vds/cron-reminder #1](https://github.com/martins-vds/cron-reminder/pull/1) | 69 | 21 → 21 | 45 → 45 | 3 → 3 | 4 | 1 | 64 |
| [cjmalloy/jasper-ui #1477](https://github.com/cjmalloy/jasper-ui/pull/1477) | 549 | 134 → 164 | 397 → 363 | 18 → 22 | 23 | 209 | 317 |
| [clarkemoyer/technologyadoptionbarriers.org #1467](https://github.com/clarkemoyer/technologyadoptionbarriers.org/pull/1467) | 80 | 20 → 20 | 59 → 59 | 1 → 1 | 0 | 48 | 32 |
| [ngx-vest-forms/ngx-vest-forms #60](https://github.com/ngx-vest-forms/ngx-vest-forms/pull/60) | 195 | 47 → 42 | 118 → 123 | 30 → 30 | 24 | 36 | 135 |
| [dev-chat/mocker #202](https://github.com/dev-chat/mocker/pull/202) | 53 | 15 → 15 | 36 → 36 | 2 → 2 | 7 | 6 | 40 |
| [ivakalol/instant-paste #1](https://github.com/ivakalol/instant-paste/pull/1) | 30 | 6 → 5 | 20 → 21 | 4 → 4 | 7 | 1 | 22 |
| [TOPOSV/Fakturace #1](https://github.com/TOPOSV/Fakturace/pull/1) | 81 | 24 → 22 | 51 → 53 | 6 → 6 | 33 | 4 | 44 |
| [TechQuery/GitHub #2](https://github.com/TechQuery/GitHub/pull/2) | 58 | 16 → 16 | 41 → 41 | 1 → 1 | 13 | 0 | 45 |
| [microting/ng2-dragula #60](https://github.com/microting/ng2-dragula/pull/60) | 49 | 6 → 6 | 30 → 30 | 13 → 13 | 3 | 15 | 31 |
| **Total** | 1269 | 326 → 327 | 861 → 852 | 82 → 90 | 164 | 346 | 759 |

The tables below list every changed score, ordered by the size of the change. See the [scoring rules](scoring.md) for thresholds and limitations.

## bQuery/bQuery #69

Head `52a01fa` · 76 scores changed · 191 sources scanned · 232 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/security/index.ts` | 100 | 5 | -95 | Formatting only · matching syntax trees · Access, security or payment path · 2 direct callers · 2 re-exports |
| `src/core/shared.ts` | 65 | 5 | -60 | Formatting only · matching syntax trees · Source code · 3 direct callers |
| `src/component/html.ts` | 45 | 5 | -40 | Formatting only · matching syntax trees · Source code · 1 direct caller · 1 re-export |
| `src/storybook/index.ts` | 45 | 5 | -40 | Formatting only · matching syntax trees · Source code · 1 direct caller |
| `src/dnd/types.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 4 type-only imports |
| `src/a11y/types.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 7 type-only imports |
| `src/media/types.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 9 type-only imports |
| `src/i18n/types.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 4 type-only imports |
| `src/testing/types.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 4 type-only imports |
| `src/forms/types.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 3 type-only imports |
| `src/store/types.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 7 type-only imports |
| `src/component/types.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 3 type-only imports |
| `src/ssr/types.ts` | 65 | 35 | -30 | Source code · 3 type-only imports |
| `src/motion/types.ts` | 65 | 35 | -30 | Source code · 12 type-only imports |
| `src/router/types.ts` | 65 | 35 | -30 | Source code · 6 type-only imports |
| `src/ssr/render.ts` | 75 | 95 | +20 | Source code · Security-related call changed · 500+ lines changed · 1 re-export |
| `src/media/index.ts` | 65 | 49 | -16 | Source code · 1 value import · 2 re-exports |
| `src/router/match.ts` | 60 | 75 | +15 | Source code · Executable code changed · 100+ lines changed · 2 direct callers |
| `src/view/process.ts` | 45 | 60 | +15 | Source code · Executable code changed · 2 direct callers |
| `src/ssr/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/a11y/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/i18n/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/forms/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/devtools/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/testing/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/plugin/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/router/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/motion/index.ts` | 65 | 51 | -14 | Source code · 1 direct caller · 2 re-exports |
| `src/router/path-pattern.ts` | 45 | 55 | +10 | Source code · Executable code changed · 2 direct callers |
| `src/view/custom-directives.ts` | 45 | 55 | +10 | Source code · Executable code changed · 2 direct callers |
| `src/plugin/types.ts` | 60 | 50 | -10 | Source code · 100+ lines changed · 2 type-only imports |
| `src/devtools/types.ts` | 60 | 50 | -10 | Source code · 100+ lines changed · 2 type-only imports |
| `src/component/component.ts` | 60 | 68 | +8 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/router/utils.ts` | 45 | 53 | +8 | Source code · Executable code changed · 1 direct caller · 1 re-export |
| `src/dnd/draggable.ts` | 80 | 73 | -7 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 1 re-export |
| `src/testing/testing.ts` | 75 | 68 | -7 | Source code · Executable code changed · 500+ lines changed · 1 re-export |
| `src/devtools/devtools.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/a11y/audit.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/forms/create-form.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/router/bq-link.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/forms/validators.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/a11y/skip-link.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/a11y/media-preferences.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/plugin/registry.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/i18n/i18n.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/a11y/trap-focus.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/a11y/roving-tab-index.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/motion/typewriter.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/motion/morph.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/a11y/announce.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/motion/parallax.ts` | 60 | 53 | -7 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/ssr/hydrate.ts` | 45 | 38 | -7 | Source code · Executable code changed · 1 re-export · 1 type-only import |
| `src/router/use-route.ts` | 45 | 38 | -7 | Source code · Executable code changed · 1 re-export |
| `src/core/element.ts` | 65 | 70 | +5 | Source code · Executable code changed · 3 direct callers · 1 re-export |
| `src/motion/reduced-motion.ts` | 65 | 70 | +5 | Source code · Executable code changed · 6 direct callers · 1 re-export |
| `src/reactive/computed.ts` | 65 | 70 | +5 | Source code · Executable code changed · 5 direct callers · 1 value import · 1 re-export · 2 type-only imports |
| `src/view/evaluate.ts` | 65 | 70 | +5 | Source code · Executable code changed · 12 direct callers · 1 re-export |
| `src/router/query.ts` | 45 | 50 | +5 | Source code · Executable code changed · 1 direct caller |
| `vite.config.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/dnd/index.ts` | 45 | 41 | -4 | Source code · 2 re-exports |
| `src/dnd/sortable.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/ssr/serialize.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/dnd/droppable.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/component/scope.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/media/device-sensors.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/media/geolocation.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/media/network.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/media/battery.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/media/breakpoints.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `src/media/media-query.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 direct caller · 1 re-export |
| `src/media/viewport.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 direct caller · 1 re-export |
| `src/media/clipboard.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 direct caller · 1 re-export |
| `src/i18n/formatting.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 direct caller · 1 re-export |
| `src/store/create-store.ts` | 80 | 78 | -2 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 1 re-export |
| `src/store/persisted.ts` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| `src/router/router.ts` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 re-export |

## martins-vds/cron-reminder #1

Head `4699608` · 5 scores changed · 31 sources scanned · 16 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `packages/domain/src/index.ts` | 60 | 70 | +10 | Source code · Executable code changed · 100+ lines changed · 2 direct callers |
| `apps/app/src/notificationAdapter.web.ts` | 45 | 38 | -7 | Source code · Executable code changed · 1 re-export |
| `supabase/functions/_shared/cors.ts` | 65 | 59 | -6 | Source code · Executable code changed · 3 value imports |
| `supabase/migrations/20260924000000_delivery_state_and_actions.sql` | 100 | 95 | -5 | Database schema or SQL · 500+ lines changed |
| `supabase/migrations/20260923000000_initial.sql` | 100 | 95 | -5 | Database schema or SQL · 500+ lines changed |

## cjmalloy/jasper-ui #1477

Head `e9e15a9` · 232 scores changed · 643 sources scanned · 1890 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/app/component/map/geocoder.ts` | 65 | 5 | -60 | Formatting only · matching syntax trees · Source code · 3 direct callers |
| `src/app/util/geocode.spec.ts` | 30 | 5 | -25 | Formatting only · matching syntax trees · Test coverage · Existing test lines changed |
| `src/app/component/map/geocoder.spec.ts` | 30 | 5 | -25 | Formatting only · matching syntax trees · Test coverage · Existing test lines changed |
| `src/app/util/geo.spec.ts` | 30 | 5 | -25 | Formatting only · matching syntax trees · Test coverage · Existing test lines changed |
| `src/app/store/graph.ts` | 60 | 75 | +15 | Source code · Executable code changed · 100+ lines changed · 2 direct callers |
| `src/app/directive/resize.directive.ts` | 60 | 73 | +13 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 value import |
| `src/app/directive/image.directive.ts` | 60 | 73 | +13 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 value import |
| `src/app/form/plugin/plugin.component.ts` | 45 | 58 | +13 | Source code · Executable code changed · 1 direct caller · 1 value import |
| `src/app/form/template/template.component.ts` | 45 | 58 | +13 | Source code · Executable code changed · 1 direct caller · 1 value import |
| `src/app/formly/tag.type.ts` | 45 | 58 | +13 | Source code · Executable code changed · 1 direct caller · 1 value import |
| `src/app/form/themes/themes.component.ts` | 45 | 58 | +13 | Source code · Executable code changed · 1 direct caller · 1 value import |
| `src/app/formly/list.type.ts` | 45 | 58 | +13 | Source code · Executable code changed · 1 direct caller · 1 value import |
| `src/app/pipe/safe.pipe.ts` | 45 | 58 | +13 | Source code · Executable code changed · 1 direct caller · 1 value import |
| `src/app/component/backgammon/backgammon.component.ts` | 75 | 86 | +11 | Source code · Executable code changed · 500+ lines changed · 2 value imports |
| `src/app/component/blog/blog-entry/blog-entry.component.ts` | 75 | 86 | +11 | Source code · Executable code changed · 500+ lines changed · 2 value imports |
| `src/app/component/filter/filter.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/kanban/kanban-column/kanban-column.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/kanban/kanban-card/kanban-card.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/notebook/note/note.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/submit/web/web.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/formly/bookmark.type.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/submit/text/text.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/graph/force-directed/force-directed.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/chat/chat-entry/chat-entry.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/submit/dm/dm.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/bulk/bulk.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/folder/file/file.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/submit/submit.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/ref/thread/thread.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/submit/upload/upload.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/ext/ext.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/notebook/notebook.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/ref/ref.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/ref/summary/summary.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/folder/folder.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/settings/setup/setup.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/user/user.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/comment/comment-edit/comment-edit.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/settings/backup/backup.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/app.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/tag/tag.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/formly/query.type.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/grid/grid.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/blog/blog.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/chat/chat-video/chat-video.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/component/backup/backup.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/submit/invoice/invoice.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/tags/tags.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/home/home.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/ref/comments/comments.component.ts` | 60 | 71 | +11 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `src/app/page/inbox/unread/unread.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/ref/errors/errors.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/ref/alts/alts.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/sort/sort.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/todo/item/item.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/ref/sources/sources.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/ref/responses/responses.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/settings/ref/ref.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/playlist/playlist.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/http/csrf.interceptor.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/settings/user/user.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/inbox/ref/ref.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/debug/debug.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/settings/me/me.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/subscription-bar/subscription-bar.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/action/inline-plugin/inline-plugin.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/inbox/all/all.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/inbox/modlist/modlist.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/ref/versions/versions.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/select-template/select-template.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/inbox/reports/reports.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/user/user-list/user-list.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/http/rate-limit.interceptor.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/inbox/alarms/alarms.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/inbox/dms/dms.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/inbox/sent/sent.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/list-editor/list-editor.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/settings/template/template.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/settings/plugin/plugin.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/user-tag-selector/user-tag-selector.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/form/code/code.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/search/search.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/action/inline-select/inline-select.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/settings/local/local.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/ext/ext-list/ext-list.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/template/template-list/template-list.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/folder/subfolder/subfolder.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/plugin/plugin-list/plugin-list.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/inbox/inbox.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/page/settings/settings.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/qr/qr.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/help-popup/help-popup.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/service/api/oembed.service.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/embed-placeholder/embed-placeholder.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/service/debug.service.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/service/api/graph.service.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/backup/backup-list/backup-list.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/component/mod/mod.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · 2 value imports |
| `src/app/app.routes.ts` | 55 | 63 | +8 | Source code · File moved · 1 direct caller · 1 value import |
| `src/app/service/clock.service.ts` | 45 | 51 | +6 | Source code · Executable code changed · 2 value imports |
| `src/app/mods/clipboard.ts` | 45 | 51 | +6 | Source code · 2 value imports |
| `src/app/service/authz.service.ts` | 100 | 95 | -5 | Access, security or payment path · Executable code changed · 26 value imports |
| `src/app/component/action/inline-password/inline-password.component.ts` | 90 | 95 | +5 | Access, security or payment path · Executable code changed · 2 value imports |
| `src/app/page/settings/password/password.component.ts` | 90 | 95 | +5 | Access, security or payment path · Executable code changed · 2 value imports |
| `src/app/http/auth.interceptor.ts` | 100 | 95 | -5 | Access, security or payment path · Executable code changed · 3 value imports |
| `src/app/component/login-popup/login-popup.component.ts` | 90 | 95 | +5 | Access, security or payment path · Executable code changed · 2 value imports |
| `src/app/service/login.service.ts` | 100 | 95 | -5 | Access, security or payment path · Executable code changed · 14 value imports |
| `src/app/page/login/login.component.ts` | 90 | 95 | +5 | Access, security or payment path · Executable code changed · 2 value imports |
| `src/app/form/ref/ref.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 4 direct callers · 2 value imports |
| `src/app/component/comment/comment.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 4 value imports |
| `src/app/service/admin.service.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 113 value imports |
| `src/app/component/ext/ext.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 5 value imports |
| `src/app/form/ext/ext.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 3 direct callers · 1 value import |
| `src/app/store/submit.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 7 value imports |
| `src/app/component/chess/chess.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 4 value imports |
| `src/app/component/tabs/tabs.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 8 value imports |
| `src/app/component/ref/ref-list/ref-list.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 19 value imports |
| `src/app/service/account.service.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 19 value imports |
| `src/app/component/action/action-list/action-list.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 4 value imports |
| `src/app/component/md/md.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 10 value imports |
| `src/app/form/plugins/plugins.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 7 direct callers · 2 value imports |
| `src/app/component/comment/comment-reply/comment-reply.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 7 value imports |
| `src/app/store/thread.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 5 value imports |
| `src/app/component/todo/todo.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 4 value imports |
| `src/app/directive/resize-handle.directive.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 10 value imports |
| `src/app/form/tags/tags.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 3 direct callers · 5 value imports |
| `src/app/store/query.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 28 value imports |
| `src/app/component/nav/nav.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 9 value imports |
| `src/app/service/origin-map.service.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 5 value imports |
| `src/app/component/query/query.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 4 value imports |
| `src/app/component/comment/comment-thread/comment-thread.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 4 value imports |
| `src/app/form/diff/diff.component.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 5 value imports |
| `src/app/formly/qr-scanner/qr-scanner.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 6 value imports |
| `src/app/component/page-controls/page-controls.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 11 value imports |
| `src/app/store/video.ts` | 65 | 70 | +5 | Source code · Executable code changed · 3 direct callers |
| `src/app/form/links/links.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 1 direct caller · 5 value imports |
| `src/app/component/select-plugin/select-plugin.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 5 value imports |
| `src/app/service/help.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 5 value imports |
| `src/app/component/lens/lens.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 5 value imports |
| `src/app/component/action/inline-tag/inline-tag.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 6 value imports |
| `src/app/service/api/ext.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 43 value imports |
| `src/app/service/action.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 8 value imports |
| `src/app/service/bookmark.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 16 value imports |
| `src/app/store/ext.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/store/plugin.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/store/template.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/util/embed.ts` | 65 | 70 | +5 | Source code · Executable code changed · 5 direct callers |
| `src/app/service/config.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 2 direct callers · 81 value imports |
| `src/app/component/settings/settings.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/component/action/confirm-action/confirm-action.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 12 value imports |
| `src/app/util/form.ts` | 65 | 70 | +5 | Source code · Executable code changed · 37 direct callers |
| `src/app/form/json/json.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/service/mod.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 38 value imports |
| `src/app/component/action/inline-button/inline-button.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 7 value imports |
| `src/app/directive/title.directive.ts` | 65 | 70 | +5 | Source code · Executable code changed · 1 direct caller · 12 value imports |
| `src/app/store/store.ts` | 65 | 70 | +5 | Source code · Executable code changed · 1 direct caller · 150 value imports |
| `src/app/service/embed.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 5 value imports |
| `src/app/store/origin.ts` | 65 | 70 | +5 | Source code · Executable code changed · 2 direct callers · 2 value imports |
| `src/app/directive/autofocus.directive.ts` | 65 | 70 | +5 | Source code · Executable code changed · 1 direct caller · 9 value imports |
| `src/app/service/api/stomp.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 11 value imports |
| `src/app/service/api/ref.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 57 value imports |
| `src/app/formly/audio-upload/audio-upload.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/formly/image-upload/image-upload.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/formly/pdf-upload/pdf-upload.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/formly/video-upload/video-upload.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/service/api/scrape.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/formly/location-picker.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 direct callers |
| `src/app/service/api/proxy.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 28 value imports |
| `src/app/service/editor.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 32 value imports |
| `src/app/store/bus.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 direct callers · 2 value imports |
| `src/app/component/loading/loading.component.ts` | 65 | 70 | +5 | Source code · Executable code changed · 53 value imports |
| `src/app/store/oembed.ts` | 65 | 70 | +5 | Source code · Executable code changed · 7 value imports |
| `src/environments/environment.ts` | 65 | 70 | +5 | Source code · Executable code changed · 8 value imports |
| `src/app/service/api/backup.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 value imports |
| `src/app/service/geocode.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 5 value imports |
| `src/app/model/tag.ts` | 65 | 70 | +5 | Source code · Executable code changed · 20 direct callers · 109 value imports |
| `src/app/directive/fake-link.directive.ts` | 65 | 70 | +5 | Source code · Executable code changed · 27 value imports |
| `src/app/pipe/thumbnail.pipe.ts` | 65 | 70 | +5 | Source code · Executable code changed · 4 direct callers · 5 value imports |
| `src/app/service/api/plugin.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 6 value imports |
| `src/app/service/api/profile.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 6 value imports |
| `src/app/service/api/tagging.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 31 value imports |
| `src/app/service/api/template.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 6 value imports |
| `src/app/service/api/user.service.ts` | 65 | 70 | +5 | Source code · Executable code changed · 8 value imports |
| `src/app/model/plugin.ts` | 65 | 70 | +5 | Source code · Executable code changed · 7 direct callers · 82 value imports · 1 type-only import |
| `src/app/model/template.ts` | 65 | 70 | +5 | Source code · Executable code changed · 5 direct callers · 42 value imports · 1 type-only import |
| `src/app/pipe/css-url.pipe.ts` | 65 | 70 | +5 | Source code · Executable code changed · 1 direct caller · 6 value imports |
| `src/app/mods/user.ts` | 65 | 70 | +5 | Source code · Executable code changed · 6 value imports |
| `src/main.ts` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `src/environments/environment.prod.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/store/account.ts` | 80 | 83 | +3 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 1 value import |
| `src/app/form/user/user.component.ts` | 80 | 83 | +3 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 1 value import |
| `src/app/component/user-clipboard/user-clipboard.component.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `src/app/formly/location-map.component.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `src/app/formly/ref.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/user-map.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/location.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/code.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/store/profile.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/input.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/duration.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/service/pwa.service.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/geometries.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/range.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/textarea.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/child-plugin.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/geo-style.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/form-field.wrapper.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/form-group.wrapper.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/editor.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/checkbox.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/multicheckbox.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/radio.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/formly/select.type.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `src/app/util/graph.ts` | 65 | 63 | -2 | Source code · 2 direct callers · 1 value import |
| `src/app/mods/mod.ts` | 45 | 43 | -2 | Source code · 1 value import |
| `src/app/mods/draft.ts` | 45 | 43 | -2 | Source code · 1 value import |
| `src/app/mods/media/playlist.ts` | 45 | 43 | -2 | Source code · 1 value import |
| `src/app/component/map/map.component.ts` | 80 | 81 | +1 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 2 value imports |
| `src/app/component/chat/chat.component.ts` | 80 | 79 | -1 | Source code · Executable code changed · 100+ lines changed · 3 value imports |
| `src/app/component/user/user.component.ts` | 80 | 79 | -1 | Source code · Executable code changed · 100+ lines changed · 3 value imports |
| `src/app/component/kanban/kanban.component.ts` | 80 | 79 | -1 | Source code · Executable code changed · 100+ lines changed · 3 value imports · 1 type-only import |
| `src/app/component/plugin/plugin.component.ts` | 80 | 79 | -1 | Source code · Executable code changed · 100+ lines changed · 3 value imports |
| `src/app/component/template/template.component.ts` | 80 | 79 | -1 | Source code · Executable code changed · 100+ lines changed · 3 value imports |
| `src/app/form/plugins/gen/gen.component.ts` | 80 | 79 | -1 | Source code · Executable code changed · 100+ lines changed · 3 value imports |
| `src/app/component/grid/grid-cell/grid-cell.component.ts` | 65 | 66 | +1 | Source code · Executable code changed · 1 direct caller · 2 value imports |
| `src/app/pipe/tag-preview.pipe.ts` | 65 | 66 | +1 | Source code · Executable code changed · 1 direct caller · 2 value imports |
| `src/app/form/admin-config/admin-config.component.ts` | 65 | 64 | -1 | Source code · Executable code changed · 3 value imports |
| `src/app/component/comment/thread-summary/thread-summary.component.ts` | 65 | 64 | -1 | Source code · Executable code changed · 3 value imports |
| `src/app/service/video.service.ts` | 65 | 64 | -1 | Source code · Executable code changed · 3 value imports |
| `src/app/store/user.ts` | 65 | 64 | -1 | Source code · Executable code changed · 3 value imports |
| `src/app/service/upload-cache.service.ts` | 65 | 64 | -1 | Source code · Executable code changed · 3 value imports |
| `src/app/service/api/origin.service.ts` | 65 | 64 | -1 | Source code · Executable code changed · 3 value imports |

## clarkemoyer/technologyadoptionbarriers.org #1467

Head `f60f722` · 48 scores changed · 402 sources scanned · 14 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

> Could not compare syntax for 16 JS/TS files. Scored using the available metadata and imports.

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/components/header/index.tsx` | 45 | 56 | +11 | Source code · Executable code changed · No line counts reported · 2 value imports |
| `tests/utils/escape-regexp.ts` | 45 | 55 | +10 | Test coverage · Executable code changed · No line counts reported · 2 direct callers |
| `tests/utils/seed-cookie-consent.ts` | 45 | 55 | +10 | Test coverage · Executable code changed · No line counts reported · 2 direct callers |
| `src/components/sidebar/index.tsx` | 45 | 51 | +6 | Source code · Executable code changed · No line counts reported · 2 value imports |
| `src/app/results/crp-2026/data-quality/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/results/crp-2026/findings/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/integrations/github/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/results/cmo-survey/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/ai-assisted-development/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/integrations/cloudflare/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/ai-assisted-development/squash-merge-incident/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/development-workflow/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/integrations/google-analytics/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/integrations/qualtrics/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/accessibility/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/integrations/microsoft-clarity/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/content-architecture/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/results/crp-2026/descriptive/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/integrations/prolific/page.tsx` | 65 | 70 | +5 | Source code · Executable code changed · 500+ lines changed |
| `src/app/making-of-tabs/integrations/google-jules/page.tsx` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `src/app/making-of-tabs/open-source/page.tsx` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `src/app/making-of-tabs/ai-assisted-development/overnight-shift/page.tsx` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `src/app/making-of-tabs/ai-validity-checks/gemini-3-1-review/methodology/page.tsx` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `src/app/making-of-tabs/ai-validity-checks/page.tsx` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `src/app/making-of-tabs/ai-validity-checks/gemini-3-1-review/branch-1-psychological-models/page.tsx` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `scripts/generate-search-index.ts` | 45 | 50 | +5 | Source code · Executable code changed · 1 direct caller |
| `src/app/making-of-tabs/ai-validity-checks/gemini-3-1-review/branch-2-maturity-models/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/making-of-tabs/tabs-presentation/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/layout.tsx` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/making-of-tabs/automation-infrastructure/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/making-of-tabs/integrations/zotero/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/making-of-tabs/seo/baseline-audit/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/making-of-tabs/seo/dashboard/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/making-of-tabs/seo/strategy/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed |
| `src/app/results/crp-2026/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/crp-2026/reliability/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/crp-2026/sensitivity/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/dashboard/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/data-quality/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/dataset-comparison/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/descriptive/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/findings/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/reliability/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/reproducibility/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/sample/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/sensitivity/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |
| `src/app/results/survey-stats/page.tsx` | 35 | 40 | +5 | Source code · Executable code changed · No line counts reported |

## ngx-vest-forms/ngx-vest-forms #60

Head `4571164` · 60 scores changed · 117 sources scanned · 184 direct dependencies

> GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `projects/ngx-vest-forms/src/public-api.ts` | 80 | 50 | -30 | Source code · 100+ lines changed · 5 type-only imports |
| `projects/ngx-vest-forms/src/lib/utils/field-path-types.ts` | 80 | 61 | -19 | Source code · 100+ lines changed · 1 value import · 1 re-export · 4 type-only imports |
| `projects/examples/src/app/validations/purchase.validations.ts` | 60 | 75 | +15 | Source code · Executable code changed · 100+ lines changed · 2 direct callers |
| `projects/ngx-vest-forms/src/lib/utils/validation-suite.ts` | 80 | 66 | -14 | Source code · 100+ lines changed · 2 value imports · 2 type-only imports |
| `projects/ngx-vest-forms/src/lib/utils/deep-required.ts` | 80 | 66 | -14 | Source code · 100+ lines changed · 2 value imports · 1 type-only import |
| `projects/ngx-vest-forms/src/lib/utils/deep-partial.ts` | 65 | 51 | -14 | Source code · 2 value imports · 2 type-only imports |
| `projects/examples/src/app/models/phonenumber.model.ts` | 65 | 51 | -14 | Source code · No line counts reported · 2 value imports · 1 type-only import |
| `projects/ngx-vest-forms/src/lib/directives/form-error-control.directive.ts` | 80 | 69 | -11 | Source code · Executable code changed · 100+ lines changed · 2 value imports · 1 re-export |
| `projects/examples/src/app/components/ui/phonenumbers/phonenumbers.component.ts` | 45 | 56 | +11 | Source code · Executable code changed · No line counts reported · 2 value imports |
| `projects/examples/src/app/models/purchase-form.model.ts` | 45 | 56 | +11 | Source code · Executable code changed · No line counts reported · 2 value imports |
| `projects/ngx-vest-forms/src/lib/tokens/debounce.token.ts` | 65 | 54 | -11 | Source code · Executable code changed · 2 value imports · 1 re-export |
| `projects/ngx-vest-forms/src/lib/errors/error-catalog.ts` | 45 | 55 | +10 | Source code · Executable code changed · 2 direct callers |
| `projects/ngx-vest-forms/src/lib/utils/form-state.utils.ts` | 65 | 56 | -9 | Source code · Executable code changed · 1 direct caller · 1 value import · 1 re-export |
| `projects/examples/src/app/swapi.service.ts` | 65 | 56 | -9 | Source code · Executable code changed · 2 value imports · 1 type-only import |
| `projects/ngx-vest-forms/src/lib/utils/array-to-object.ts` | 60 | 68 | +8 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `projects/ngx-vest-forms/src/lib/utils/field-path.utils.ts` | 80 | 73 | -7 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 1 re-export |
| `projects/ngx-vest-forms/src/lib/utils/equality.ts` | 65 | 58 | -7 | Source code · 2 direct callers · 1 re-export |
| `projects/examples/src/app/components/ui/wizard/wizard-navigation.component.ts` | 45 | 38 | -7 | Source code · Executable code changed · No line counts reported · 1 re-export |
| `projects/examples/src/app/components/ui/wizard/wizard-steps.component.ts` | 45 | 38 | -7 | Source code · Executable code changed · No line counts reported · 1 re-export |
| `projects/ngx-vest-forms/src/lib/directives/validate-root-form.directive.ts` | 60 | 66 | +6 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 re-export |
| `projects/ngx-vest-forms/src/lib/components/control-wrapper/control-wrapper.component.ts` | 60 | 66 | +6 | Source code · Executable code changed · 100+ lines changed · 1 value import · 1 re-export |
| `eslint.config.mjs` | 60 | 66 | +6 | Source code · Executable code changed · 100+ lines changed · 2 value imports |
| `projects/examples/src/app/models/wizard-form.model.ts` | 45 | 51 | +6 | Source code · Executable code changed · 2 value imports |
| `projects/ngx-vest-forms/src/lib/directives/form-model.directive.ts` | 45 | 51 | +6 | Source code · Executable code changed · 1 value import · 1 re-export |
| `projects/ngx-vest-forms/src/lib/directives/form-model-group.directive.ts` | 45 | 51 | +6 | Source code · Executable code changed · 1 value import · 1 re-export |
| `projects/ngx-vest-forms/src/lib/directives/error-display-mode.token.ts` | 45 | 51 | +6 | Source code · Executable code changed · 1 value import · 1 re-export |
| `projects/examples/src/app/models/validation-demo.model.ts` | 45 | 51 | +6 | Source code · Executable code changed · No line counts reported · 2 value imports |
| `projects/ngx-vest-forms/src/lib/utils/form-utils.ts` | 80 | 85 | +5 | Source code · Executable code changed · 100+ lines changed · 5 direct callers · 1 re-export |
| `projects/ngx-vest-forms/src/lib/directives/form-error-display.directive.ts` | 65 | 70 | +5 | Source code · Executable code changed · 6 value imports · 1 re-export |
| `projects/ngx-vest-forms/src/lib/exports.ts` | 65 | 70 | +5 | Source code · Executable code changed · 15 value imports · 1 re-export |
| `projects/ngx-vest-forms/src/lib/constants.ts` | 65 | 70 | +5 | Source code · Executable code changed · 8 value imports · 1 re-export |
| `projects/examples/src/app/models/business-hours-form.model.ts` | 65 | 70 | +5 | Source code · Executable code changed · No line counts reported · 4 value imports |
| `projects/ngx-vest-forms/src/lib/testing/simple-form-with-validation-config.stories.ts` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `projects/ngx-vest-forms/src/lib/testing/simple-form.stories.ts` | 50 | 55 | +5 | Source code · Executable code changed · 100+ lines changed |
| `projects/ngx-vest-forms/src/lib/testing/dynamic-structure-validation-issue.stories.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `projects/ngx-vest-forms/src/lib/testing/simple-form-with-validation-options.stories.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `tailwind.config.js` | 35 | 40 | +5 | Source code · Executable code changed |
| `projects/examples/src/main.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `projects/ngx-vest-forms/src/test-setup.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `projects/ngx-vest-forms/.storybook/test-runner.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `projects/ngx-vest-forms/src/lib/utils/validation-config-builder.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| `projects/examples/src/app/components/smart/purchase-form/purchase-form.component.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `projects/examples/src/app/validations/business-hours.validations.ts` | 60 | 63 | +3 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `projects/examples/src/app/components/smart/business-hours-form/business-hours-form.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `projects/examples/src/app/app.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `projects/examples/src/app/components/ui/address/address.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · No line counts reported · 1 value import |
| `projects/examples/src/app/components/ui/business-hour/business-hour.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · No line counts reported · 1 value import |
| `projects/examples/src/app/components/ui/business-hours/business-hours.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · No line counts reported · 1 value import |
| `projects/ngx-vest-forms/src/lib/utils/shape-validation.ts` | 80 | 78 | -2 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 1 re-export |
| `projects/ngx-vest-forms/src/lib/directives/form-control-state.directive.ts` | 65 | 67 | +2 | Source code · Executable code changed · 3 value imports · 1 re-export |
| `projects/ngx-vest-forms/src/lib/utils/field-clearing.ts` | 65 | 63 | -2 | Source code · Executable code changed · 2 direct callers · 1 re-export |
| `projects/examples/src/app/validations/wizard.validations.ts` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `projects/examples/src/app/validations/validation-demo.validations.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `projects/examples/src/app/components/smart/validation-config-demo/validation-config-demo.component.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `projects/examples/src/app/product.service.ts` | 45 | 43 | -2 | Source code · 1 value import |
| `projects/examples/src/app/components/smart/wizard-form/wizard-form.component.ts` | 45 | 43 | -2 | Source code · Executable code changed · No line counts reported · 1 value import |
| `projects/examples/src/app/components/ui/theme-switcher/theme-switcher.component.ts` | 45 | 43 | -2 | Source code · Executable code changed · No line counts reported · 1 value import |
| `projects/examples/src/app/components/ui/wizard/index.ts` | 45 | 43 | -2 | Source code · No line counts reported · 1 value import |
| `projects/ngx-vest-forms/src/lib/testing/simple-form.ts` | 65 | 64 | -1 | Source code · Executable code changed · 3 value imports |
| `projects/ngx-vest-forms/src/lib/components/form-group-wrapper/form-group-wrapper.component.ts` | 45 | 46 | +1 | Source code · Executable code changed · 1 value import · 1 re-export |

## dev-chat/mocker #202

Head `63a805f` · 13 scores changed · 217 sources scanned · 24 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `packages/backend/src/shared/models/express/RequestWithAuthSession.ts` | 90 | 80 | -10 | Access, security or payment path · 2 type-only imports |
| `packages/backend/src/shared/utils/session-token.model.ts` | 90 | 80 | -10 | Access, security or payment path · 2 type-only imports |
| `packages/backend/src/search/search.persistence.service.ts` | 45 | 55 | +10 | Source code · Executable code changed · 2 direct callers |
| `packages/backend/src/search/search.model.ts` | 45 | 35 | -10 | Source code · 1 type-only import |
| `packages/backend/src/search/search.controller.ts` | 45 | 51 | +6 | Source code · Executable code changed · 2 value imports |
| `packages/backend/src/search/search.const.ts` | 45 | 51 | +6 | Source code · Executable code changed · 2 value imports |
| `packages/backend/src/auth/auth.controller.ts` | 100 | 95 | -5 | Access, security or payment path · Executable code changed · 100+ lines changed · 2 value imports |
| `packages/backend/src/shared/middleware/authMiddleware.ts` | 90 | 95 | +5 | Access, security or payment path · Executable code changed · 1 direct caller · 1 value import |
| `packages/backend/src/shared/utils/session-token.const.ts` | 90 | 95 | +5 | Access, security or payment path · Executable code changed · 2 value imports |
| `packages/backend/src/index.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `packages/backend/src/auth/auth.const.ts` | 90 | 88 | -2 | Access, security or payment path · Executable code changed · 1 value import |
| `packages/frontend/src/App.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `packages/frontend/src/index.css` | 35 | 33 | -2 | Stylesheet · 1 value import |

## ivakalol/instant-paste #1

Head `4adb0ee` · 8 scores changed · 12 sources scanned · 15 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `client/src/utils/clipboard.ts` | 45 | 55 | +10 | Source code · Executable code changed · 2 direct callers |
| `client/src/App.css` | 65 | 63 | -2 | Stylesheet · 500+ lines changed · 1 value import |
| `client/src/components/ClipboardArea.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/App.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/components/RoomInfo.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/components/RoomSelector.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `client/src/components/Toast.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `client/src/index.css` | 35 | 33 | -2 | Stylesheet · 1 value import |

## TOPOSV/Fakturace #1

Head `9701175` · 37 scores changed · 49 sources scanned · 98 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/utils/helpers.ts` | 45 | 55 | +10 | Source code · Executable code changed · 2 direct callers |
| `client/src/contexts/ThemeContext.tsx` | 45 | 53 | +8 | Source code · Executable code changed · 1 direct caller · 1 value import |
| `client/src/components/Clients/ClientForm.css` | 70 | 64 | -6 | Stylesheet · 100+ lines changed · 3 value imports |
| `client/src/App.tsx` | 45 | 51 | +6 | Source code · Executable code changed · 2 value imports |
| `client/src/components/Auth/Auth.css` | 35 | 41 | +6 | Stylesheet · 2 value imports |
| `client/src/components/Auth/Register.tsx` | 100 | 95 | -5 | Access, security or payment path · Executable code changed · 100+ lines changed · 1 value import |
| `src/controllers/authController.ts` | 100 | 95 | -5 | Access, security or payment path · Executable code changed · 100+ lines changed · 1 value import |
| `src/middleware/auth.ts` | 100 | 95 | -5 | Access, security or payment path · Executable code changed · 10 value imports |
| `client/src/components/Auth/Login.tsx` | 90 | 88 | -2 | Access, security or payment path · Executable code changed · 1 value import |
| `src/routes/auth.ts` | 90 | 88 | -2 | Access, security or payment path · Executable code changed · 1 value import |
| `client/src/components/Invoices/InvoiceForm.tsx` | 75 | 73 | -2 | Source code · Executable code changed · 500+ lines changed · 1 value import |
| `client/src/theme.css` | 65 | 63 | -2 | Stylesheet · 500+ lines changed · 1 value import |
| `client/src/components/Invoices/InvoiceList.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/components/Settings/Settings.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/components/Dashboard/Dashboard.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `src/controllers/statsController.ts` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/components/Clients/ClientForm.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/components/Clients/ClientList.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `src/controllers/invoiceController.ts` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/components/Transactions/TransactionForm.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `client/src/components/Settings/Settings.css` | 50 | 48 | -2 | Stylesheet · 100+ lines changed · 1 value import |
| `client/src/components/Invoices/Invoices.css` | 50 | 48 | -2 | Stylesheet · 100+ lines changed · 1 value import |
| `client/src/components/Dashboard/Dashboard.css` | 50 | 48 | -2 | Stylesheet · 100+ lines changed · 1 value import |
| `client/src/components/Clients/ClientList.css` | 50 | 48 | -2 | Stylesheet · 100+ lines changed · 1 value import |
| `client/src/components/Layout/Layout.css` | 50 | 48 | -2 | Stylesheet · 100+ lines changed · 1 value import |
| `src/controllers/clientController.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/controllers/transactionController.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `client/src/components/Transactions/TransactionList.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `client/src/components/Statistics/Statistics.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `client/src/components/Layout/Layout.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/routes/clients.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/routes/invoices.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `client/src/fonts/roboto-normal.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/routes/transactions.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/routes/stats.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `client/src/index.css` | 35 | 33 | -2 | Stylesheet · 1 value import |
| `client/src/App.css` | 35 | 33 | -2 | Stylesheet · 1 value import |

## TechQuery/GitHub #2

Head `c5b29a4` · 13 scores changed · 18 sources scanned · 31 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `src/page/Repo.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `src/page/Issue.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `src/components/NavBar.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `src/page/Milestone.tsx` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `src/page/Gist.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/page/User.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/page/Events.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/page/Gists.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/page/Users.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/page/Repos.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/App.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/page/Home.tsx` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `src/utility.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |

## microting/ng2-dragula #60

Head `8885071` · 18 scores changed · 53 sources scanned · 23 direct dependencies

| File | Before | After | Change | New reasons |
| --- | ---: | ---: | ---: | --- |
| `libs/ng2-dragula/src/MockDrake.ts` | 65 | 70 | +5 | Source code · Executable code changed · 2 direct callers · 1 value import · 1 re-export |
| `apps/demo/src/main.ts` | 35 | 40 | +5 | Source code · Executable code changed |
| `apps/demo/src/app/app.module.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/app.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/01-basic.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/02-events.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/03-spill.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/04-revert.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/05-copy.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/06-copy-model.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/07-handle.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/08-click.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/09-ngfor.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `apps/demo/src/app/examples/10-nested.component.ts` | 45 | 48 | +3 | Source code · Executable code changed · 1 value import |
| `libs/ng2-dragula/src/components/dragula.directive.ts` | 65 | 67 | +2 | Source code · Executable code changed · 3 value imports · 1 re-export |
| `apps/demo/src/app/examples/00-canary.component.ts` | 60 | 58 | -2 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| `apps/demo-e2e/src/support/commands.ts` | 45 | 43 | -2 | Source code · Executable code changed · 1 value import |
| `libs/ng2-dragula/src/spec/test-host.component.ts` | 40 | 38 | -2 | Test coverage · Executable code changed · Existing test lines changed · 1 value import |
