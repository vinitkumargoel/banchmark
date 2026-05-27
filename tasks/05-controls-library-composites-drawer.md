# 05 — Controls library, shared composites & control detail drawer

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The flagship slice. It builds the reusable list/board composites that the rest of the app depends on
(`DataTable`, `FilterBar`, `SavedViewsTabs`, `Kanban`, and the `useUrlState` hook), then delivers the Controls
library page and the Control detail drawer end-to-end. This establishes the **list-page pattern** (filters →
saved views → table/board → URL sync → bulk actions → route modal) and the **detail-drawer pattern** (tabbed
drawer, inline edit, comments) reused by Frameworks, Risks, and others.

See PRD pages 5 & 6, the URL-state architectural constraint, and *INTERACTIONS* 5–9, 11–14, 16, 17.

## Acceptance criteria

- [x] Reusable `DataTable` (`role="table"`, `role="row"`, `aria-sort`, column-visibility menu, sort on any header, multi-select, density-aware), `FilterBar`, `SavedViewsTabs`, and a generic drag-and-drop `Kanban` built — each ≤ 220 lines.
- [x] `useUrlState` syncs search, filter chips, sort, and view mode to query params; reloading restores the exact view.
- [x] Controls page columns per spec (checkbox, ID, Name, Frameworks chip stack, Status, Owner, Evidence count, Last reviewed, Next review); search debounced 150ms; framework/status/owner/evidence-status filters + sort work (Interaction 5).
- [x] Saved views tabs (All / My controls / Failing / No evidence + 2 seeds); "Save current view" persists a new view to the store (Interaction 6).
- [x] Bulk select with shift-click range + ⌘-click add/remove; a bottom selection bar appears with Reassign owner / Mark needs review / Archive, each opening a confirmation dialog and firing a toast (Interactions 7, 16).
- [x] Board view: 5 columns matching `ControlStatus`; dragging a card changes status optimistically through a store action, appends an activity event, and is reflected on the Table view (Interaction 8).
- [x] New-control route modal at `/app/controls/new` opens over the list via `backgroundLocation`; direct navigation to the URL also opens the modal over the list (Interaction 11).
- [x] Control detail drawer ≥ 560px wide with tabs Overview · Evidence · Mappings · Activity · Comments; `Esc` closes; URL reflects the open drawer (`?drawer=control:CTL-…`); opening another drawer replaces rather than stacks (Interaction 12).
- [x] Inline edit of owner (Combobox) and next-review date updates the Controls table cell optimistically and appends an activity event visible on the Activity tab (Interactions 9, 13).
- [x] Comments: threaded, with an `@mention` Combobox picker (keyboard nav) that filters People, inserts a styled chip, renders the mention as a token, and submits on Enter at end of comment (Interaction 14).
- [x] Real empty + loading states; build clean.

## Blocked by

- Blocked by [Task 04](04-app-layout-navigation-routing.md) (app frame, routing, route-modal plumbing).

## PRD sections addressed

- PAGE 5 (Controls library), PAGE 6 (Control detail drawer)
- ARCHITECTURAL CONSTRAINTS (URL state sync, route-based modals, drawer pattern)
- INTERACTIONS 5, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17
