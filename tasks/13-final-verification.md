# 13 — Final verification, dark-mode QA & final report

**Type:** HITL (human design / UX review)

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

Run the PRD *VERIFICATION LOOP* end-to-end, fix every issue, QA every page in both themes, wire the dev-only
error-boundary test buttons, and produce the required *FINAL REPORT*. The HITL step is a human walking the
product for look/feel and dark-mode correctness before sign-off.

See PRD *VERIFICATION LOOP*, *FINAL REPORT*, and *ANTI-PATTERNS*.

## Acceptance criteria

- [x] `npm install` clean (no peer-dep warnings); `npm run build` zero TypeScript errors/warnings and no `any` in source; `npm run dev` no runtime console warnings on first paint.
- [x] Every item in the PRD *VERIFICATION LOOP* walkthrough passes (sidebar nav + breadcrumb, theme/density persistence, ⌘K, Controls filters/sort/saved views/bulk, kanban DnD persistence, New-risk wizard, route modals + direct URL, drawer inline edit + activity, @mention comments, notifications, print, 380px responsive, keyboard shortcuts, focus order).
- [x] Every page looks intentional in **both** light and dark themes — no "almost works in dark mode" leftovers.
- [x] A dev-only hidden button throws a test error per route to confirm each error boundary renders its fallback (Interaction 19).
- [x] No component over 220 lines; no unused imports/exports/variables; no console errors or warnings; no banned anti-patterns present.
- [x] `README.md` includes a `## Dependencies` justification for any package beyond the fixed stack.
- [x] Final Report produced: `src/` folder tree (two levels), total file + source line counts, gzipped JS/CSS build sizes, a table of every keyboard shortcut, a table of every Zustand store action, deviations from spec with reasoning, and follow-up items.
- [ ] **Human sign-off** on overall look/feel and dark-mode review.

## Blocked by

- Blocked by all prior tasks: [01](01-scaffold-tokens-theme.md), [02](02-ui-primitive-library.md), [03](03-types-data-stores.md), [04](04-app-layout-navigation-routing.md), [05](05-controls-library-composites-drawer.md), [06](06-frameworks-evidence.md), [07](07-risks.md), [08](08-vendors-audits-incidents.md), [09](09-policies-tasks-people-trainings.md), [10](10-overview-reports-charts.md), [11](11-settings-command-palette-shortcuts.md), [12](12-landing-page.md).

## PRD sections addressed

- VERIFICATION LOOP
- FINAL REPORT
- ANTI-PATTERNS, INTERACTION 19 (error boundaries)
