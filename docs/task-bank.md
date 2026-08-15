# Future task bank

1. Preserve selection for hidden records while pruning records removed by refresh. Systems: selection/filter/refresh. Wrong fixes clear on filter, preserve deleted IDs, intersect visible page. Patch: selection reducer/workspace hook. Test controlled refresh.
2. Ignore a late response from an older search query. Systems: search/request ownership/loading. Wrong fixes debounce only or compare result length. Patch: search hook/service token. Test deferred requests resolve out of order.
3. Roll back only one failed optimistic edit while a sibling edit succeeds. Systems: optimistic overlays/concurrency/server reconciliation. Wrong fix whole-snapshot rollback. Patch: optimistic reducer. Test two deferred mutations.
4. Keep drawer open across refresh when record remains, close safely when deleted, restore focus. Systems: drawer/refresh/identity/focus. Wrong fix close on every refresh or show stale copy. Patch: drawer/workspace. E2E focus test.
5. Merge refreshed remote fields without overwriting dirty form fields. Systems: editor/remote refresh/dirty tracking. Wrong fix reset form on prop change. Patch: edit form hook. Component test.
6. Suppress global shortcuts while focus belongs to input, textarea, select, contenteditable. Systems: keyboard/editing/modal. Wrong fix disable shortcuts whenever drawer open. Patch: shortcut hook. E2E keyboard test.
7. Applying a saved view must reset page but preserve an explicit drawer deep link when valid. Systems: saved views/URL/pagination/drawer. Wrong fix replace entire query string. Patch: URL state hook. Router test.
8. A partial bulk update should clear successful selections but retain failed selections with an announcement. Systems: bulk/selection/live region. Wrong fix clear all or none. Patch: bulk hook/reducer. Component test.
9. Background refresh must not erase optimistic overlays still pending. Systems: refresh/optimistic state. Wrong fix replace canonical collection wholesale. Patch: case store. Deferred test.
10. A deleted active row should choose a deterministic neighboring focus fallback after rerender. Systems: deletion/table/focus/identity. Wrong fix index identity. Patch: table focus hook. E2E.
11. Sorting must remain stable for equal values across refresh. Systems: sorting/stable IDs/refresh. Wrong fix rely on engine incidental order. Patch: comparator utility. Unit test.
12. URL filter parsing must reject invalid values without creating replace-navigation loops. Systems: URL state/effects/router. Wrong fix normalize every render. Patch: query-state hook. Router test.
13. Preference hydration should not overwrite a user change made before storage finishes. Systems: persistence/local state/async hydration. Wrong fix unconditional hydration set. Patch: persisted state hook. Controlled promise test.
14. Escape should close command palette before drawer, while respecting IME composition. Systems: keyboard/modal hierarchy/input. Wrong fix document-level unconditional Escape. Patch: modal stack/shortcut hook. E2E.
15. Live announcements for refresh should not repeat from unrelated rerenders. Systems: live region/async status/render lifecycle. Wrong fix derive message from loading boolean. Patch: announcement reducer. Component test.
16. Page clamps after deletion only when current page becomes invalid. Systems: pagination/deletion/filtering. Wrong fix reset to page 1 for every mutation. Patch: pagination hook. Unit test.
17. Command search should retain keyboard active item by ID when results reorder. Systems: search/keyboard/identity. Wrong fix active index. Patch: command palette state. Component test.
18. Saved-view rename must update active view label without mutating stored view objects. Systems: persistence/identity/derived state. Wrong fix object mutation. Patch: saved-view reducer. Unit test.
19. Strict Mode must not double-register visibility/online refresh listeners. Systems: effects/listeners/refresh. Wrong fix module singleton. Patch: refresh hook. StrictMode test.
20. A bulk mutation started on selected IDs must not silently include IDs selected afterward. Systems: selection/async snapshot/bulk. Wrong fix read live selection on resolve. Patch: bulk action hook. Deferred test.
21. Search result activation must open a record and restore focus to palette opener when drawer later closes. Systems: command palette/routing/drawer/focus. Patch: focus manager. E2E.
22. Status filtering must account for optimistic status overlays before server confirmation. Systems: derived filtering/optimistic state. Wrong fix filter canonical records only. Patch: selectors. Unit test.
23. Retry of a failed optimistic mutation must supersede its failure notice without duplicating timeline entries. Systems: optimistic mutations/notifications/activity. Patch: mutation ledger. Component test.
24. Refresh triggered while document is hidden should defer until visibility returns without issuing duplicate requests. Systems: visibility/listeners/async request ownership. Patch: refresh hook/service. Controlled lifecycle test.

These tasks span identity, async ordering, reconciliation, optimistic state, accessibility/focus, keyboard ownership, lifecycle, persistence, URL state, bulk behavior, rendering, and derived state.
