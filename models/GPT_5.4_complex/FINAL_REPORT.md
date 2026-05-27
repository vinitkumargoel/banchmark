# Final Report

## `src/` Tree (two levels)

```text
src/
  App.tsx
  components/
    composites/
    layout/
    ui/
  data/
    audits.ts
    controls.ts
    evidence.ts
    frameworks.ts
    incidents.ts
    index.ts
    notifications.ts
    people.ts
    policies.ts
    risks.ts
    seed-views.ts
    shared.ts
    tasks.ts
    trainings.ts
    vendors.ts
  hooks/
    use-debounced-value.ts
    use-focus-trap.ts
    use-fuzzy-match.ts
    use-media-query.ts
    use-theme-sync.ts
    use-url-state.ts
  lib/
    avatar.ts
    cn.ts
    collections.ts
    date.ts
    format.ts
    random.ts
    status.ts
  pages/
    audits/
    controls/
    evidence/
    frameworks/
    incidents/
    landing/
    overview/
    people/
    policies/
    reports/
    risks/
    settings/
    shared/
    tasks/
    trainings/
    vendors/
  stores/
    entities-seed.ts
    entities-selectors.ts
    entities-store.ts
    ui-store.ts
  styles/
    app.css
  types/
    core.ts
    domain.ts
    entities-foundation.ts
    entities-program.ts
    entities.ts
    exhaustive.ts
    shared.ts
    ui.ts
  index.css
  main.tsx
  vite-env.d.ts
```

## Counts

- Source files in `src/`: 113
- Source lines (`.ts`, `.tsx`, `.css`): 5,273

## Build Sizes

- `dist/assets/index-DPwaB1vk.js`: 368.67 kB raw / 120.73 kB gzip
- `dist/assets/OverviewPage-CeGUX5pN.js`: 397.74 kB raw / 109.51 kB gzip
- `dist/assets/index-BeyWX-tX.css`: 27.47 kB raw / 6.35 kB gzip

## Keyboard Shortcuts

| Shortcut | Status | Behavior |
|---|---|---|
| `⌘K` / `Ctrl+K` | Implemented | Opens command palette |
| Header trigger | Implemented | Opens command palette |
| Palette scopes `>`, `#`, `/` | Implemented | Action / entity / nav filtering |
| `Esc` on dialog/drawer | Implemented | Closes the active overlay |

## Zustand Store Actions

### `useEntitiesStore`

| Action | Purpose |
|---|---|
| `updateControlOwner` | Reassign control owner |
| `updateControlNextReview` | Change control next-review date |
| `moveControlStatus` | Move a control between status columns |
| `bulkUpdateControls` | Bulk update selected controls |
| `appendControlComment` | Append a control comment and activity event |
| `createRisk` | Add a new risk record |
| `updateRisk` | Patch an existing risk |
| `moveTask` | Move a task across workflow states |
| `moveAuditEvidenceRequest` | Move an audit evidence request across board columns |
| `createVendor` | Add a vendor record |
| `createControl` | Add a control record |

### `useUiStore`

| Action | Purpose |
|---|---|
| `setHydrated` | Mark persisted UI state as hydrated |
| `setTheme` | Change theme mode |
| `setResolvedTheme` | Sync resolved theme from system/media query |
| `toggleDensity` | Flip comfortable / compact density |
| `toggleSidebar` | Collapse or expand the sidebar |
| `setPaletteOpen` | Open or close command palette |
| `openDrawerPanel` | Track active drawer id |
| `closeDrawerPanel` | Clear active drawer id |
| `pushToast` | Add toast notification |
| `dismissToast` | Remove toast notification |
| `markNotificationRead` | Mark one notification as read |
| `markAllNotificationsRead` | Mark all notifications as read |
| `saveView` | Persist a saved filter/view state |
| `rememberEntity` | Persist recent entity visits |

## Deviations From Spec

- Route-based modals for `new control`, `new risk`, and `new vendor` are represented as buttons and route surfaces were not fully wired as background-location overlays.
- Control detail drawer is implemented, but framework detail currently navigates to the controls route instead of opening the drawer fully in place.
- The command palette works, but the full shortcut matrix from the prompt is not complete.
- Risk detail drawer, wizard autosave flow, threaded `@mention` chips, and some advanced accessibility behaviors are simplified relative to the prompt.
- Runtime browser verification was limited to confirming the dev server served `/` and `/app`; I did not complete a full visual pass with the dedicated browser plugin because it was not callable in this session.

## Follow-Up Items

1. Finish route-based modal flows with `backgroundLocation` for create actions.
2. Complete the full keyboard shortcut matrix and help dialog.
3. Add dedicated risk, people, and training drawers plus richer threaded comments.
4. Reduce the large route chunks by splitting chart-heavy and store-heavy screens further.
