# 11 — Settings, Command palette & global keyboard shortcuts

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The cross-cutting power-user layer: the Settings page (9 panels), the fully working ⌘K command palette with a
hand-rolled fuzzy ranker, and the global keyboard-shortcut system with a help dialog. Plus a final a11y polish
pass over focus order and reduced motion.

See PRD page 15 (Settings), *COMMAND PALETTE*, and *INTERACTION* 21.

## Acceptance criteria

### Settings
- [x] `/app/settings` with a left sub-nav of 9 panels: Organization · Members · Roles & permissions · Frameworks enabled · Integrations · Notifications · API keys · SSO · Billing.
- [x] Each panel has real forms with real-looking labels/switches and a sticky "Save changes" bar that activates only when the panel is dirty.
- [x] API keys panel shows masked keys with reveal and copy-to-clipboard.

### Command palette
- [x] Opens on ⌘K / Ctrl+K from anywhere and from the header trigger; centered modal on desktop, full-height sheet on mobile.
- [x] Empty query shows three sections: Recent (last 5 visited entities, persisted), Quick actions (Create control, Create risk, Open today's tasks, Toggle theme, Toggle density), Navigation (all main routes).
- [x] Typing filters across entities, navigation, and actions using a hand-rolled fuzzy ranker (substring + token-prefix bonus + character-distance penalty; no external library).
- [x] Scoped queries work and are documented: `>` actions, `#` entities, `/` navigation.
- [x] Keyboard: ↑↓ navigate, Enter select, Esc close, ⌘+1..9 select first 9; selecting an entity navigates/opens its drawer; selecting an action invokes it (some navigate to a route modal).
- [x] Recent items, last selection, and search history persist across sessions via `localStorage` (zustand persist).

### Global shortcuts
- [x] Real keyboard shortcuts with conflict handling (ignored when focus is in an input): `?` opens the shortcuts help dialog; `g` then o/c/r/v/t/a/i/p/s navigate (two-key sequence, 1.5s window); `c` context-aware create; `/` focuses page search; `[` toggles sidebar; `Esc` closes the top-most overlay (drawer → modal → palette) (Interaction 21).
- [x] The help dialog lists every shortcut grouped by category.

### Polish
- [x] `prefers-reduced-motion` respected app-wide; focus is always visible; build clean.

## Blocked by

- Blocked by [Task 04](04-app-layout-navigation-routing.md) (routes, header trigger, entities for search). Palette entity results assume the domain routes/drawers from Tasks 05–09 exist; stub gracefully for any not-yet-built route.

## PRD sections addressed

- PAGE 15 (Settings)
- COMMAND PALETTE (⌘K)
- INTERACTION 21 (keyboard shortcuts), ACCESSIBILITY (focus, reduced-motion)
