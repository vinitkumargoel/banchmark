# 03 — Domain types, seeded mock data & Zustand stores

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The data backbone every page reads from. Implement all domain types exactly per the PRD model, generate the
deterministic seeded mock data at the required volumes (internally consistent across entities), and build the
`useEntitiesStore` + `useNotificationsStore` with the activity-append mutation pattern and memoized selectors.
No page UI here — but the data must be fully queryable and consistent.

See PRD *DOMAIN MODEL*, *MOCK DATA*, *STATE MANAGEMENT*.

## Acceptance criteria

- [x] All types from *DOMAIN MODEL* implemented under `src/types/`; any entity with a `status` field uses a discriminated union, with an exhaustive `switch` helper that has a `never` catch.
- [x] Mock data under `src/data/`, one file per entity, deterministically seeded (stable across reloads), not inlined in components.
- [x] Volumes met: 15 People (one `isCurrentUser`); 5 Frameworks (SOC 2 CC1–CC9 with ≥60 controls, ISO 27001 Annex A.5–A.18 with ≥50, HIPAA Admin/Physical/Technical safeguards, GDPR, PCI-DSS); 120+ Controls (status mix per spec); 225 Evidence (~25 expiring ≤30 days); 35 Risks; 12 named Vendors; 6 Audits (states per spec); 25 Incidents; 18 Policies (2–4 versions each); 10 Trainings; 60+ Tasks.
- [x] Referential integrity: `risk.linked_controls`, `audit.findings`, and evidence→control links all reference real ids; each control's evidence count matches its linked evidence.
- [x] `useEntitiesStore` exposes normalized collections: `controls`, `evidence`, `risks`, `vendors`, `audits`, `incidents`, `policies`, `trainings`, `tasks`, `people`, `frameworks`, `activity`.
- [x] Every mutation goes through a store action (returns `void`, no direct mutation) and appends an `ActivityEvent` to the affected entity's `activity` **and** the global feed.
- [x] `useNotificationsStore` implemented (included in `useUiStore`).
- [x] Memoized selectors provided, including `selectFailingControls`, `selectMyTasks(personId)`, `selectControlsByFramework(key)`.
- [x] Build clean; no `any`.

## Blocked by

- Blocked by [Task 01](01-scaffold-tokens-theme.md) (project scaffold).

## PRD sections addressed

- DOMAIN MODEL
- MOCK DATA
- STATE MANAGEMENT (`useEntitiesStore`, `useNotificationsStore`, selectors, activity pattern)
