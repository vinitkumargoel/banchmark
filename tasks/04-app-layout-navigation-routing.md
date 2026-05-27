# 04 — App layout, navigation, routing shell & header chrome

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The `/app` frame that hosts every page: the `<AppLayout>` parent route with sidebar + top header + `<Outlet/>`,
lazy-loaded routes with route-level skeletons and per-route error boundaries, breadcrumb, skip-to-content, and
the header chrome (theme/density toggles wired, notifications bell + panel, user menu, and a command-palette
trigger button — the palette itself lands in Task 11). Placeholder page stubs are fine where a later slice owns
the real page.

See PRD *NAVIGATION*, the routing *ARCHITECTURAL CONSTRAINTS*, and *INTERACTIONS* 4, 15, 22.

## Acceptance criteria

- [x] `<AppLayout>` renders sidebar + header + `<Outlet/>`; all 13 WORKSPACE/ADMIN nav items present with lucide icons; Tasks shows an assigned-to-me count badge.
- [x] Every route is lazy-loaded via `React.lazy` with a route-level `<Suspense fallback={<Skeleton/>}>`; each route has its own error boundary with a useful (non-generic) fallback.
- [x] Breadcrumb reflects the route hierarchy (e.g. `Frameworks / SOC 2 / CC6 …`).
- [x] Sidebar collapse/expand persisted (240px ↔ 56px); collapsed shows icons with hover tooltips; mobile = overlay drawer with backdrop that traps focus and closes on `Esc` (Interaction 4).
- [x] Sidebar top workspace switcher (deterministic 24px tile), bottom usage card + user row menu (Profile / Switch workspace / Sign out).
- [x] Header (56px): hamburger (mobile), breadcrumb, centered command-palette trigger button styled as a wide input reading `Search controls, risks, vendors…  ⌘K`, theme toggle (sun/moon/monitor), density toggle, notifications bell with unread dot, user avatar menu.
- [x] Notifications panel opens as a Popover from the bell, grouped Today / Yesterday / Earlier, with mark-read individually and all, and a live unread count (Interaction 15).
- [x] Skip-to-content link, visible only on focus, jumps past sidebar and header (Interaction 22).
- [x] Route transition animation per the Animation Spec (180ms opacity + 4px translateY, no exit); layout remains usable at 380px width.
- [x] Build clean; no console errors.

## Blocked by

- Blocked by [Task 02](02-ui-primitive-library.md) (primitives) and [Task 03](03-types-data-stores.md) (stores for nav counts + notifications).

## PRD sections addressed

- NAVIGATION (Sidebar, Top header)
- ARCHITECTURAL CONSTRAINTS (routing, lazy-load, error boundary per route)
- INTERACTIONS 4 (mobile drawer), 15 (notifications panel), 22 (skip-to-content)
