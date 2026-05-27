# 10 — Overview dashboard, Reports & charts

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The data-visualization slice: the shared chart components (Recharts) under `src/components/charts/`, the
Overview dashboard, and the Reports area with a print stylesheet. This depends only on the data/store layer
(Task 03), though it benefits from domain pages existing for cross-links.

See PRD page 2 (Overview), page 15 (Reports), and *INTERACTION* 20 (print).

## Acceptance criteria

- [x] Chart components built on Recharts: 30-day sparkline, stacked horizontal bars, and a heat-map grid using severity tokens.
- [x] Overview (`/app`): page title + period selector (Last 7 days / Last 30 days / Last quarter / YTD / Custom) + refresh button with last-updated timestamp.
- [x] KPI strip of 7 cards (Open findings, Controls failing, Evidence expiring next 30 days, Open risks high+, Vendors due for review, SLA breaches, Active incidents), each with the metric, a delta vs. previous period, and a 30-day sparkline.
- [x] Two-column section: "Control health by framework" (stacked horizontal bars implemented / in progress / failing per framework) and "Risk heat map" (5×5 likelihood × impact grid with cell counts and severity intensity).
- [x] "My tasks" table (current user's 8 tasks via `selectMyTasks`); "Recent activity" (last 20 events with actor avatar, action sentence, entity link, relative timestamp); "Upcoming audit milestones" (next 5 with date, audit name, owner).
- [x] Reports (`/app/reports`): list of the 6 standard reports; clicking one renders a printable report view.
- [x] Print: `⌘P` / Print produces a clean layout via `@media print` — sidebar, header, and non-print chrome hidden; tables expand fully (Interaction 20).
- [x] Build clean.

## Blocked by

- Blocked by [Task 03](03-types-data-stores.md) (data + selectors). Benefits from the domain pages (Tasks 06–09) for entity cross-links, but does not hard-depend on them.

## PRD sections addressed

- PAGE 2 (Overview), PAGE 15 (Reports)
- ARCHITECTURAL CONSTRAINTS (charts), INTERACTION 20 (print)
