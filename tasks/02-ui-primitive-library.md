# 02 — Shared UI primitive library

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

Hand-build the reusable UI primitive kit under `src/components/ui/` (no shadcn/ui, Radix, Headless UI, or cmdk —
build every primitive yourself). This covers the atomic and mid-level primitives shared by every page. The
complex *composites* (`DataTable`, `Kanban`, `FilterBar`, `SavedViewsTabs`, `CommandPalette`) are built in the
slices that first consume them (Tasks 04, 05, 11) so they ship with a real integration.

See PRD *ARCHITECTURAL CONSTRAINTS* (primitive list), *ACCESSIBILITY*, and *ANIMATION SPEC*.

## Acceptance criteria

- [x] These primitives exist, themed for light **and** dark, each ≤ 220 lines: `Button`, `IconButton`, `Card`, `Badge`, `StatusDot`, `Avatar`, `Input`, `Textarea`, `Select`, `Combobox`, `Checkbox`, `Switch`, `RadioGroup`, `Tabs`, `Tooltip`, `Popover`, `Dialog`, `Drawer`, `Menu`, `Toast` (provider + `useToast`), `Progress`, `Skeleton`, `EmptyState`, `Pagination`, `KbdHint`.
- [x] `Avatar` renders initials with a deterministic color derived from a name hash.
- [x] `Dialog` and `Drawer` trap focus, restore focus on close, and close on `Esc` (shared `useFocusTrap` hook).
- [x] `Combobox` implements the correct ARIA pattern (`role="combobox"`, `aria-expanded`, `aria-activedescendant`) with full keyboard navigation; `Menu` supports keyboard nav.
- [x] Every icon-only control (incl. `IconButton`) has an `aria-label`.
- [x] `Toast`: bottom-right, auto-dismiss 4s, stacks up to 3, success/info/warning/error variants, `role="status"` (info/success) or `role="alert"` (warning/error) (Interaction 16).
- [x] All interactive elements show a visible 2px focus ring using `--focus-ring`.
- [x] Animations follow the Animation Spec (modal 150/180ms, drawer 200ms transform, toast 200ms) and collapse to 0 under `prefers-reduced-motion`.
- [x] A dev-only primitives gallery route renders each primitive in both themes for verification; no console warnings; build clean.

## Blocked by

- Blocked by [Task 01](01-scaffold-tokens-theme.md) (tokens + theme).

## PRD sections addressed

- ARCHITECTURAL CONSTRAINTS (UI primitives)
- ACCESSIBILITY (focus trap, ARIA combobox, aria-labels, toasts, focus ring)
- ANIMATION SPEC
