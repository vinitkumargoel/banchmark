# HelixGRC

A unified governance, risk & compliance (GRC) workspace for B2B SaaS security teams —
the system of record for running SOC 2, ISO 27001, HIPAA, GDPR and PCI-DSS programs at once.

Built as a production-grade, single-page React application: ~15 pages, hand-built UI
primitives, shared cross-page state, full light/dark theming, keyboard ergonomics, and
strict TypeScript.

## Getting started

```bash
npm create vite@latest helixgrc -- --template react-ts
cd helixgrc
npm install
npm install tailwindcss @tailwindcss/vite framer-motion lucide-react recharts react-router-dom clsx date-fns zustand
npm run dev
```

Then:

```bash
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # typecheck (tsc -b) + production build
npm run preview  # preview the production build
```

## Stack

React 18 · Vite · TypeScript (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) ·
Tailwind CSS v4 (`@tailwindcss/vite`) · Framer Motion · lucide-react · Recharts ·
React Router DOM v6 · clsx · date-fns · Zustand.

## Dependencies

Only the fixed stack from the build spec is used. No `tailwind.config.js` — the theme is
extended via a CSS `@theme` block in `src/index.css`. Notes on stack choices:

- **React pinned to 18 / React Router pinned to v6** — the spec fixes the stack at React 18
  and React Router DOM **v6** (it relies on v6 route-based-modal patterns via
  `useLocation().state.backgroundLocation`). `npm create vite` now scaffolds React 19 / RR v7,
  so both were pinned back down to match the spec.
- **Inter & JetBrains Mono** are loaded via a Google Fonts `<link>` in `index.html` (no npm
  package added); the stack falls back to `ui-sans-serif` / `ui-monospace` if unavailable.

No other packages are added beyond the fixed stack.

## Project layout

```
src/
  index.css            design tokens (light/dark), base layer, density, print, a11y
  main.tsx             app entry
  App.tsx              routing shell
  lib/                 small framework-agnostic helpers (cn, …)
  types/               domain types (discriminated unions + exhaustive switch helpers)
  data/                seeded, internally-consistent mock data (one file per entity)
  stores/              Zustand stores (ui, entities, notifications)
  hooks/               useUrlState, useFuzzyMatch, useKeyboardShortcut, useFocusTrap, …
  components/ui/        hand-built primitive library
  components/layout/    sidebar, header, app layout
  components/command/   command palette
  components/charts/     Recharts wrappers
  components/grc/         domain-specific reusable bits
  pages/                one component per page
```
