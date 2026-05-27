# 07 — Risks (list, heat map, wizard, drawer)

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The Risks area end-to-end: the list page with a Table/Heat-map toggle, the 4-step "New risk" wizard route
modal with conditional fields and draft autosave, and the Risk detail drawer with an editable treatment plan.
This is its own slice because the wizard and heat map are substantial interactions.

See PRD pages 8 & 9, and *INTERACTIONS* 10, 11, 12.

## Acceptance criteria

- [x] Risks list (`/app/risks`): filter bar (search, status, owner, framework, severity range), saved views tabs, and a Table/Heat-map view toggle.
- [x] Risk table columns per spec (ID, title, owner, likelihood, impact, inherent score, residual score, treatment, status, next review).
- [x] Heat-map view: 5×5 likelihood × impact grid with cell counts and color intensity from severity tokens; clicking a cell filters the table to that cell.
- [x] Filters + sort + view mode sync to URL; severity-range filter works.
- [x] New-risk wizard route modal (`/app/risks/new`): 4 steps Identify → Assess → Treat → Review; per-step validation blocks advancing on invalid input; fields conditionally show by treatment type (Mitigate / Accept / Transfer / Avoid); draft autosaves to Zustand on every change and restores when the modal is reopened; a summary review screen shows correct values; submit creates the risk in the store and it appears in the table (Interaction 10).
- [x] Modal opens over the list via `backgroundLocation`; direct navigation to `/app/risks/new` also works (Interaction 11).
- [x] Risk detail drawer reuses the Task 05 drawer pattern with tabs Overview · Treatment · Linked controls · Activity · Comments; the Treatment tab shows the plan plus an editable list of mitigating actions with assignees and due dates; mutations append activity (Interaction 12).
- [x] Empty + loading states; build clean.

## Blocked by

- Blocked by [Task 05](05-controls-library-composites-drawer.md) (composites, drawer pattern, route-modal plumbing, `useUrlState`).

## PRD sections addressed

- PAGE 8 (Risks), PAGE 9 (Risk detail)
- INTERACTIONS 10 (wizard), 11 (route modals), 12 (drawer pattern)
