# 01 — Scaffold, design tokens, theme & density system

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

Stand up the project skeleton and the entire design-token + theming foundation that every other slice builds
on. Initialize Vite + React 18 + TypeScript with the fixed stack and strict compiler flags, then declare all
design tokens in `src/index.css` for both themes, and wire the theme/density/sidebar state in `useUiStore` with
no-flash hydration. Render a bare app root that boots cleanly — full layout/nav comes in Task 04.

See PRD *STACK*, *AESTHETIC*, *STATE MANAGEMENT* (the `useUiStore` + no-flash requirements), and
*INTERACTIONS* 1–3.

## Acceptance criteria

- [x] `npm run dev` boots the exact fixed stack (React 18 + Vite + TS, Tailwind v4 via `@tailwindcss/vite`, framer-motion, lucide-react, recharts, react-router-dom v6, clsx, date-fns, zustand). No extra packages without a README `## Dependencies` justification.
- [x] `tsconfig.json` sets `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes` to `true`.
- [x] Single `@import "tailwindcss"` in `src/index.css`; no `tailwind.config.js` unless theme is extended via CSS `@theme`.
- [x] All color tokens from the PRD table declared under `:root` (light) and `:root[data-theme="dark"]` (complete inverted dark palette, status bg at 12% opacity on dark).
- [x] Typography, radius/shape, the single allowed shadow, and density tokens defined; `data-density="compact"` → 32px rows / 12px card padding, `comfortable` → 44px / 16px.
- [x] `useUiStore` holds at least `theme`, `resolvedTheme`, `density`, `sidebarCollapsed`; persisted to `localStorage` via zustand persist and hydrated on mount.
- [x] Theme supports light / dark / **system**; system mode tracks `prefers-color-scheme` via a `matchMedia` listener (Interaction 1).
- [x] Inline pre-mount script in `index.html` reads `localStorage` and sets `data-theme` before React mounts — **no flash of wrong theme** on reload.
- [x] Baseline `prefers-reduced-motion: reduce` handling and an `.sr-only` class are defined; `--focus-ring` token wired for a 2px focus ring.
- [x] `npm run build` passes with zero TS errors/warnings and no `any`; no console errors/warnings on first paint.

## Blocked by

- None — can start immediately.

## PRD sections addressed

- STACK
- AESTHETIC (Color tokens, Typography, Shape & spacing)
- STATE MANAGEMENT (`useUiStore` persist, no-flash theme script)
- INTERACTIONS 1 (theme), 2 (density), 3 (sidebar persisted)
- ACCESSIBILITY (focus ring, `.sr-only`, reduced-motion)
