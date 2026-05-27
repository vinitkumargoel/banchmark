# HelixGRC

A unified governance, risk, and compliance (GRC) platform for B2B SaaS companies.

Built with React 18 + Vite + TypeScript (strict), Tailwind CSS v4, and Zustand.

## Getting started

```bash
npm install
npm run dev
```

## Stack

- React 18 + Vite + TypeScript (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)
- Tailwind CSS v4 via `@tailwindcss/vite`
- Framer Motion (minimal animations)
- lucide-react (icons)
- Recharts (charts)
- React Router DOM v6 (nested routes, route-based modals)
- clsx (class utilities)
- date-fns (date formatting)
- Zustand (state management with localStorage persist)

## Dependencies

All dependencies are fixed per the build spec. No extra packages added.

## Features

- 15+ pages covering the full GRC workflow
- Light / dark / system theme with no-flash hydration
- Keyboard shortcuts and command palette (⌘K)
- Drag-and-drop kanban boards
- Route-based modals and drawers
- Threaded comments with @mentions
- Density toggle (comfortable / compact)
- Print-optimized report views
- Full accessibility (ARIA, focus management, skip-to-content)