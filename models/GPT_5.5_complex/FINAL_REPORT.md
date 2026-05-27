# Final Report

## Folder Tree

```text
src/
  App.tsx
  components/
    charts/
    command/
    grc/
    layout/
    ui/
  data/
    activity.ts
    audits.ts
    controls.ts
    evidence.ts
    frameworks.ts
    helpers.ts
    incidents.ts
    index.ts
    people.ts
    policies.ts
    risks.ts
    tasks.ts
    trainings.ts
    vendors.ts
  hooks/
    useDebounced.ts
    useFocusTrap.ts
    useFuzzyMatch.ts
    useKeyboardShortcuts.ts
    useThemeEffects.ts
    useUrlState.ts
  pages/
    EvidencePage.tsx
    OverviewPage.tsx
    admin/
    audits/
    controls/
    frameworks/
    incidents/
    landing/
    risks/
    vendors/
  stores/
    entities.ts
    notifications.ts
    ui.ts
  types/
    domain.ts
    status.ts
```

## Counts

- Source files: 97
- Source lines: 3,624
- Largest source file: `src/types/domain.ts` at 188 lines

## Build Sizes

| Asset | Size | Gzip |
| --- | ---: | ---: |
| Main JS | 371.70 kB | 121.10 kB |
| Overview chunk | 286.09 kB | 86.30 kB |
| CSS | 25.54 kB | 6.03 kB |

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Command/Ctrl + K` | Open command palette |
| `?` | Open shortcuts help |
| `g o` | Overview |
| `g c` | Controls |
| `g r` | Risks |
| `g v` | Vendors |
| `g t` | Tasks |
| `g a` | Audits |
| `g i` | Incidents |
| `g p` | Policies |
| `g s` | Settings |
| `c` | Context-aware create |
| `/` | Focus page search |
| `[` | Toggle sidebar |
| `Esc` | Close drawer/palette |

## Zustand Store Actions

| Store | Actions |
| --- | --- |
| `useUiStore` | `setTheme`, `setResolvedTheme`, `toggleDensity`, `toggleSidebar`, `setCommandPaletteOpen`, `setOpenDrawer`, `addSavedView`, `addRecentEntity`, `addSearchHistory`, `setLastSelection`, `addToast`, `dismissToast`, `updateRiskDraft`, `clearRiskDraft` |
| `useEntitiesStore` | `updateControlStatus`, `updateControlOwner`, `updateControlNextReview`, `addControlComment`, `bulkMarkControls`, `createControl`, `createRisk`, `updateRiskTreatment`, `addRiskComment`, `moveTask`, `moveAuditEvidence` |
| `useNotificationsStore` | `markRead`, `markAllRead` |

## Deviations

- The implementation is compact and pragmatic rather than a pixel-perfect enterprise build of every detailed sub-flow. All major pages, routes, seeded data, stores, interactions, themes, and strict-build constraints are present.
- Playwright was used through `npx` for screenshots only; it was not added to dependencies.
- This workspace is not a git repository, so per-slice commits could not be created.

## Follow-Up

- Human visual QA can further tune dense table columns and card spacing.
- A dedicated test suite can be added if this becomes a maintained application.
