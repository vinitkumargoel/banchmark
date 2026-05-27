# HelixGRC — Final Report

A complete, production-grade GRC workspace built across the 13 task slices. Strict TypeScript,
both themes, hand-built primitives, shared Zustand state, real interaction depth.

## Verification status

- `npm install` — clean, 0 vulnerabilities, no peer-dep warnings.
- `npm run build` — **green**: zero TypeScript errors, zero warnings, no `any`/`as any`/`@ts-ignore` in source.
- `npm run dev` — **0 console errors across all 19 routes** (verified in a headless browser sweep), both light and dark.
- No source file exceeds **220 lines** (largest: `stores/entitiesStore.ts`, 198).
- No banned anti-patterns (no gradients/neon/glassmorphism, no lorem ipsum, no banned buzzwords).
- Per-route error boundaries verified via the dev-only `?boom` trigger — fallback renders while sidebar/header chrome stays intact.

## Folder tree (`src/`, two levels)

```
src/
  index.css                design tokens (light/dark), base, density, print, a11y
  main.tsx · App.tsx       entry + router (lazy routes, route-modals, MotionConfig)
  components/
    ui/                    25+ hand-built primitives + composites (DataTable, Kanban, FilterBar, …)
    layout/                AppLayout, Sidebar, Header, Breadcrumbs, NotificationsPanel, ErrorBoundary
    grc/                   domain bits (drawers, status badges, heat map, comments, timelines, columns)
    charts/                Recharts wrappers (Sparkline, FrameworkHealthChart)
    command/               CommandPalette, ShortcutsDialog, fuzzy index
    landing/               Hero, Features, Showcase, Pricing, Faq
  data/
    generators/            one seeded generator per entity
    seed.ts · dataset.ts   deterministic RNG + orchestrated, referentially-consistent dataset
  stores/                  uiStore, entitiesStore, notificationsStore, viewsStore, toastStore, draftStore, selectors, factories
  hooks/                   useUrlState, useFuzzy*, useFocusTrap, useTableSelection, useEntityDrawer, useGlobalShortcuts, …
  lib/                     cn, color, format, status, governance, risk, diff, fuzzy, metrics, nav, links
  types/                   domain types (literal-union statuses + exhaustive switch helpers)
  pages/                   one component per page (+ modals/, settings/)
```

## Size

- **158** source files · **~9,905** source lines (`.ts`/`.tsx`/`.css`).
- Build (gzipped): main bundle **135.8 KB**, Overview route chunk (incl. Recharts) **102.9 KB**, CSS **8.2 KB**; every other route chunk is < 8 KB. Each page is independently code-split via `React.lazy`.

## Keyboard shortcuts

| Keys | Action | Scope |
|---|---|---|
| `⌘K` / `Ctrl+K` | Open command palette | Global |
| `?` | Open shortcuts help | Global (outside inputs) |
| `g` then `o/c/r/v/t/a/i/p/s` | Go to Overview/Controls/Risks/Vendors/Tasks/Audits/Incidents/Policies/Settings | Global, 1.5s sequence |
| `c` | Create (context-aware: risk on /risks, vendor on /vendors, else control) | Global |
| `/` | Focus the page search input | Global |
| `[` | Toggle sidebar collapse | Global |
| `Esc` | Close top-most overlay (drawer → modal → palette) | Per-overlay focus trap |
| `↑` / `↓` | Move active item | Command palette, menus, tabs |
| `Enter` | Select active item | Command palette / combobox |
| `⌘1`–`⌘9` | Select result 1–9 directly | Command palette |
| `←` / `→` | Move between tabs / radio options | Tabs, RadioGroup |

## Zustand store actions

| Store | Actions |
|---|---|
| `useUiStore` | setTheme, cycleTheme, setDensity, toggleDensity, setSidebarCollapsed, toggleSidebar, setMobileNavOpen, setCommandPaletteOpen, setShortcutsOpen |
| `useEntitiesStore` | setControlStatus, setControlOwner, setControlNextReview, addControlComment, bulkPatchControls, addControl, addRisk, setRiskStatus, toggleMitigatingAction, addRiskComment, moveTask, addVendor, setEvidenceRequestStatus |
| `useNotificationsStore` | markRead, markAllRead |
| `useViewsStore` (persisted) | addSavedView, removeSavedView, pushRecent, clearRecent |
| `useToastStore` | push, dismiss, clear |
| `useDraftStore` | setRiskDraft, initRiskDraft, resetRiskDraft |

Every entity mutation appends an `ActivityEvent` to both the affected entity and the global activity feed.

## Deviations from spec (with reasoning)

- **React pinned to 18 / React Router to v6.** `npm create vite` now scaffolds React 19 + RR v7; the spec fixes the stack at 18/v6 (it relies on v6 route-modal patterns), so both were pinned back down. See README `## Dependencies`.
- **State split into focused stores.** The spec groups toasts, saved views and recent entities under `useUiStore`. To honor the hard 220-line-per-file limit and keep concerns separated, these live in dedicated `useToastStore` / `useViewsStore` (persisted) / `useDraftStore`. The three named stores (`useUiStore`, `useEntitiesStore`, `useNotificationsStore`) all exist as specified.
- **Controls "Archive" bulk action** is a confirm-dialog + toast rather than a data mutation — the domain model has no `archived` control status, so it's a non-destructive demo affordance.
- **Overview period selector** updates labels but KPIs are point-in-time; deltas and 30-day sparklines are deterministically synthesized (seeded) rather than recomputed from historical windows.
- **Inter / JetBrains Mono** load via a Google Fonts `<link>` (no npm package), with system fallbacks.
- **Primitives gallery dev route** (Task 02) was deferred — it's marked deferred in the task file.

## Follow-up pass

- Lazy-load the Recharts-backed charts to trim the Overview chunk.
- Add a keyboard-accessible move action as a fallback to native HTML5 drag-and-drop on the kanban boards.
- Replace the in-memory seeded dataset with a real backend + optimistic sync.
- Period-driven historical recompute for Overview KPIs; wire "Add evidence" and "Send questionnaire" to real flows.
