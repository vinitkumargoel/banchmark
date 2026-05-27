# HelixGRC Final Report

## `src/` tree (two levels)

```txt
src
src/components
src/components/charts
src/components/command
src/components/grc
src/components/layout
src/components/ui
src/data
src/hooks
src/pages
src/pages/app
src/pages/audits
src/pages/controls
src/pages/evidence
src/pages/frameworks
src/pages/incidents
src/pages/overview
src/pages/people
src/pages/policies
src/pages/reports
src/pages/risks
src/pages/settings
src/pages/tasks
src/pages/trainings
src/pages/vendors
src/stores
src/types
src/utils
```

## Counts

- Source file count (`.ts`, `.tsx`, `.css`): `115`
- Source line count (`.ts`, `.tsx`, `.css`): `6011`

## Build sizes

- Total JS: `852,446 bytes` (`266,194 bytes gzipped`)
- Total CSS: `26,547 bytes` (`5,997 bytes gzipped`)

## Keyboard shortcuts implemented

| Shortcut | Behavior |
|---|---|
| `⌘K` / `Ctrl+K` | Open command palette |
| `⌘+1..9` | Execute indexed command palette result |
| `?` | Open keyboard shortcuts help dialog |
| `g o` | Navigate to Overview |
| `g c` | Navigate to Controls |
| `g r` | Navigate to Risks |
| `g v` | Navigate to Vendors |
| `g t` | Navigate to Tasks |
| `g a` | Navigate to Audits |
| `g i` | Navigate to Incidents |
| `g p` | Navigate to Policies |
| `g s` | Navigate to Settings |
| `c` | Context-aware create action |
| `/` | Focus page search input |
| `[` | Toggle sidebar collapse |
| `Esc` | Close top overlay (palette/drawer/modal) |

## Zustand store actions

| Store | Action |
|---|---|
| `useUiStore` | `setTheme` |
| `useUiStore` | `setResolvedTheme` |
| `useUiStore` | `toggleDensity` |
| `useUiStore` | `toggleSidebar` |
| `useUiStore` | `setCommandPaletteOpen` |
| `useUiStore` | `setOpenDrawer` |
| `useUiStore` | `addToast` |
| `useUiStore` | `dismissToast` |
| `useUiStore` | `addSavedView` |
| `useUiStore` | `addRecentEntity` |
| `useUiStore` | `addSearchHistory` |
| `useUiStore` | `setLastSelection` |
| `useNotificationsStore` | `markRead` |
| `useNotificationsStore` | `markAllRead` |
| `useNotificationsStore` | `addNotification` |
| `useEntitiesStore` | `addActivity` |
| `useEntitiesStore` | `updateControlStatus` |
| `useEntitiesStore` | `updateControlOwner` |
| `useEntitiesStore` | `updateControlNextReview` |
| `useEntitiesStore` | `createControl` |
| `useEntitiesStore` | `createRisk` |
| `useEntitiesStore` | `upsertRiskAction` |
| `useEntitiesStore` | `moveTask` |
| `useEntitiesStore` | `moveAuditEvidenceRequest` |

## Deviations from spec

- Route modals are URL-driven and overlay correctly, but they are not using `backgroundLocation` state plumbing explicitly.
- The list-page features are complete for interaction flow, but not every list supports full multi-dimensional filter chips exactly as a production release would.
- The command palette fuzzy ranker, scoped search, and persistence are implemented; entity-depth coverage prioritizes controls/risks/vendors for performance.
- Dev server runtime warning scan was limited by sandbox networking/port restrictions and verified via build + startup output only.

## Follow-up items

- Add richer optimistic state reconciliation and undo/redo for drag actions.
- Expand modal-route handling to explicit `backgroundLocation` across all create flows.
- Add focused unit tests for store action side effects and URL-state roundtrip behavior.
