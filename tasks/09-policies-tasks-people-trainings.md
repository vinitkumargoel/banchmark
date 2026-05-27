# 09 — Policies, Tasks, People & Trainings

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The remaining list / kanban / drawer pages, grouped because each is a self-contained vertical reusing existing
composites: Policies (with a real version diff), Tasks (kanban across all entities), People (grid + drawer),
and Trainings (table + drawer).

See PRD page 15 (Policies, Trainings, Tasks, People) and *INTERACTION* 8.

## Acceptance criteria

### Policies
- [x] `/app/policies`: table grouped by category. Policy detail shows a version dropdown and a real two-column diff between any two selected versions (at minimum line-level, with added/removed markers on success/danger backgrounds), plus an approvers list with approval-status icons.

### Tasks
- [x] `/app/tasks`: primary Kanban (To do / In progress / Blocked / In review / Done) across all entities; cards show task title, entity link (e.g. `CTL-04219`), assignee avatar, due date, priority; drag-and-drop moves columns and dispatches a store action (Interaction 8). Alternate Table view; filters by assignee, priority, entity type, and due range.

### People
- [x] `/app/people`: grid of 15 people, each with an initials avatar (deterministic color), name, role, department, # assigned controls, # open tasks; click opens a drawer with that person's assignment list (reuses the Task 05 drawer).

### Trainings
- [x] `/app/trainings`: table of trainings with completion rates; clicking opens a drawer with per-person completion status.

### Shared
- [x] Lists with filters sync state to URL; real empty + loading states; build clean.

## Blocked by

- Blocked by [Task 05](05-controls-library-composites-drawer.md) (DataTable, Kanban, drawer pattern, `useUrlState`).

## PRD sections addressed

- PAGE 15 (Policies, Trainings, Tasks, People)
- INTERACTION 8 (drag-and-drop kanban)
