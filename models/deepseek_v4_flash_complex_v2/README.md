# HelixGRC

Governance, Risk & Compliance (GRC) platform for B2B SaaS companies.

## Stack

- React 18 + Vite + TypeScript (strict mode with `noUncheckedIndexedAccess` & `exactOptionalPropertyTypes`)
- Tailwind CSS v4 via `@tailwindcss/vite`
- Framer Motion (sparingly used per animation spec)
- lucide-react (icons)
- Recharts (charts)
- React Router DOM v6 (nested routes, `<Outlet/>`, route-based modals)
- clsx (classnames utility)
- date-fns (date handling)
- Zustand (state management with persist middleware)

## Dependencies

All packages are part of the fixed stack from PROPMT.md. No extra packages added.

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```