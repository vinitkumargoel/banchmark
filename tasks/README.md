# HelixGRC — Implementation Tasks

Vertical-slice issues derived from [`PROPMT.md`](../PROPMT.md) (the *HelixGRC — Level 10 Frontend Build Prompt*).
Each file is an independently-grabbable issue. Slices are **tracer bullets**: they cut through every layer
they touch (types → mock data → Zustand store → UI primitives → page → interactions) and are verifiable on
their own. All slices are **AFK** (autonomous) except the final QA pass, which is **HITL** (human design review).

> The PRD has no numbered user stories, so each issue references PRD **page numbers** (the 15 PAGES) and
> **interaction numbers** (the 22 INTERACTIONS) instead.

## Slices

| # | Title | Type | Blocked by |
|---|---|---|---|
| 01 | [Scaffold, design tokens, theme & density](01-scaffold-tokens-theme.md) | AFK | — |
| 02 | [Shared UI primitive library](02-ui-primitive-library.md) | AFK | 01 |
| 03 | [Domain types, seeded mock data & Zustand stores](03-types-data-stores.md) | AFK | 01 |
| 04 | [App layout, navigation, routing shell & header chrome](04-app-layout-navigation-routing.md) | AFK | 02, 03 |
| 05 | [Controls library, shared composites & detail drawer](05-controls-library-composites-drawer.md) | AFK | 04 |
| 06 | [Frameworks & Evidence](06-frameworks-evidence.md) | AFK | 05 |
| 07 | [Risks (list, heat map, wizard, drawer)](07-risks.md) | AFK | 05 |
| 08 | [Vendors, Audits & Incidents](08-vendors-audits-incidents.md) | AFK | 05 |
| 09 | [Policies, Tasks, People & Trainings](09-policies-tasks-people-trainings.md) | AFK | 05 |
| 10 | [Overview dashboard, Reports & charts](10-overview-reports-charts.md) | AFK | 03 |
| 11 | [Settings, Command palette & keyboard shortcuts](11-settings-command-palette-shortcuts.md) | AFK | 04 |
| 12 | [Landing / marketing page](12-landing-page.md) | AFK | 02 |
| 13 | [Final verification, dark-mode QA & final report](13-final-verification.md) | HITL | 01–12 |

## Dependency graph

```
01 scaffold ─┬─ 02 primitives ─┐
             │                 ├─ 04 app frame ─┬─ 05 controls+composites ─┬─ 06 frameworks & evidence
             └─ 03 data/stores ┘                │                          ├─ 07 risks
                     │                          │                          ├─ 08 vendors/audits/incidents
                     │                          │                          └─ 09 policies/tasks/people/trainings
                     ├─ 10 overview/reports     └─ 11 settings/⌘K/shortcuts
                     │
02 primitives ─────── 12 landing

13 final verification  ← depends on everything (01–12)
```

## Suggested order

1. **01** first (everything depends on it).
2. **02** and **03** in parallel.
3. **04** once 02 + 03 land. **12 (landing)** can also start any time after 02.
4. **05** unlocks the domain fan-out. After it, **06–09** and **11** run in parallel; **10** needs only 03.
5. **13** last — it's the HITL design/QA review and Final Report.

## Conventions

- Stack is fixed (see PRD *STACK*). No extra packages without a one-line README `## Dependencies` justification.
- No file > 220 lines. No `any` / `as any` / `@ts-ignore`. No console errors or warnings.
- Every list page: search + filters + sort + view mode sync to URL via `useUrlState`; reload restores the view.
- Every entity mutation goes through a store action that appends an `ActivityEvent` to the entity **and** the global feed.
- Every page must look intentional in **both** light and dark themes.
