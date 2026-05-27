# 06 — Frameworks & Evidence

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

Two read-heavy, control-centric pages that reuse the composites and the control drawer from Task 05. The
Frameworks grid + framework detail (with collapsible sections and an in-place control drawer), and the Evidence
page with a Table/Calendar toggle.

See PRD pages 3, 4, 7.

## Acceptance criteria

- [x] Frameworks grid (`/app/frameworks`): one card per `FrameworkKey` showing name, version, total controls, % implemented (progress bar), last assessment date, next audit date, owner; clicking a card → `/app/frameworks/:key`.
- [x] Framework detail (`/app/frameworks/:key`): header with version selector + "Export status report"; stat strip (total / implemented / in progress / needs review / failing / not started).
- [x] Framework detail sectioned list: collapsible logical sections (e.g. SOC 2 CC1–CC9) each containing a compact control table (control ID, name, status badge, owner avatar, evidence count, last reviewed).
- [x] Clicking a control row opens the **Task 05 control drawer in place** — no navigation away.
- [x] Evidence (`/app/evidence`): filter bar (search, type, framework, status, owner); Table columns per spec (name, type, controls chip stack, status, last collected, next due, owner, source).
- [x] Evidence Calendar view groups items by `next_due` in a month grid; items appear as compact rows under each day.
- [x] Specific per-filter empty states (e.g. "No expiring evidence in the next 30 days for SOC 2") (Interaction 17).
- [x] Evidence list state syncs to URL; build clean.

## Blocked by

- Blocked by [Task 05](05-controls-library-composites-drawer.md) (DataTable/FilterBar composites + control detail drawer).

## PRD sections addressed

- PAGE 3 (Frameworks), PAGE 4 (Framework detail), PAGE 7 (Evidence)
- INTERACTION 17 (empty states)
