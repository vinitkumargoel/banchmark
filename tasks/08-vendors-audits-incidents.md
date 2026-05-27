# 08 — Vendors, Audits & Incidents

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The three entities whose detail views are dense enough to be **full pages** rather than drawers. Grouped
together because they share the list → full-detail-page pattern (and Audits reuses the Task 05 Kanban).

See PRD pages 10–14 and *INTERACTION* 8 (kanban DnD).

## Acceptance criteria

### Vendors
- [x] List (`/app/vendors`) with Grid/Table toggle; each card/row shows name, category, tier badge, monthly spend (tabular), contract-renewal relative tag ("Renews in 23 days", warning color if ≤ 30 days), owner avatar, questionnaire completion %. 12 named vendors present.
- [x] Detail full page (`/app/vendors/:id`) with tabs Profile · Questionnaire · Contracts · Risks · Activity; Questionnaire = 12 categories with completion progress that expand to an in-page accordion of questions/responses with severity-colored indicators.
- [x] New-vendor modal at `/app/vendors/new` opens over the list and via direct navigation.

### Audits
- [x] List (`/app/audits`) with tabs by `AuditState`; table columns per spec; row click → `/app/audits/:id`.
- [x] Detail (`/app/audits/:id`) header with a state stepper across `AuditState` (current step highlighted, timestamps on completed steps); tabs Overview · Findings · Evidence requests · Timeline · Files.
- [x] Findings tab lists findings (severity, control affected, response, remediation due, status); Evidence-requests tab is a kanban (Requested → Provided → Accepted → Rejected) with drag-and-drop updating the store (Interaction 8); Timeline tab is a chronological log.

### Incidents
- [x] List (`/app/incidents`) with filter bar (severity, state, owner, date range) and Table/Timeline toggle (timeline grouped by day with severity-colored markers); table columns include time-to-mitigate and time-to-resolve.
- [x] Detail full page (`/app/incidents/:id`) with a state-machine visualization (Open → Investigating → Mitigated → Resolved → Closed) with timestamps; tabs Overview · Timeline · Affected · Post-mortem · Activity.

### Shared
- [x] All three lists sync filter/sort/view state to URL; real empty + loading states; build clean.

## Blocked by

- Blocked by [Task 05](05-controls-library-composites-drawer.md) (DataTable/FilterBar composites, Kanban, `useUrlState`, route-modal plumbing).

## PRD sections addressed

- PAGE 10 (Vendors), PAGE 11 (Vendor detail), PAGE 12 (Audits), PAGE 13 (Audit detail), PAGE 14 (Incidents + incident detail)
- INTERACTION 8 (drag-and-drop kanban)
