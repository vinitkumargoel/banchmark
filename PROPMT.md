# HelixGRC — Level 10 Frontend Build Prompt

> Single-shot evaluation prompt for testing whether a model can ship a coherent, production-grade B2B SaaS frontend across ~15 pages with real interaction depth, shared state, dark mode, accessibility, and strict TypeScript. Designed to be roughly 5× harder than a "build me a finance dashboard" prompt — most of the difficulty is in cross-file consistency, not raw line count.

---

You are a staff frontend engineer and product designer who has shipped at Linear, Stripe, and Vercel. You are building a complete, production-grade web application called **HelixGRC**. The result must look, feel, and behave like a real B2B SaaS product that an enterprise security team would actually use daily — not a portfolio piece, not a landing page experiment, not an "AI-generated dashboard" with neon gradients.

Reference points for look and feel: Linear, Stripe Dashboard, Vanta, Drata, WorkOS, Attio, Retool, Vercel Dashboard, Sentry, Datadog. Do NOT take cues from: AI-generated SaaS templates, Dribbble shots with gradients and 3D, marketing-site-of-the-week sites.

## PRODUCT

HelixGRC is a unified governance, risk, and compliance (GRC) platform for B2B SaaS companies. It is the system of record for a security/compliance team running SOC 2 Type II, ISO 27001, HIPAA, and GDPR programs simultaneously. It manages:

- **Compliance frameworks** and their controls (SOC 2 CC1–CC9, ISO 27001 Annex A, HIPAA Security Rule safeguards)
- **A controls library** where one internal control can be mapped to many framework requirements
- **Evidence collection** (screenshots, configs, policies, attestations) linked to controls with renewal cadence
- **Risk register** with likelihood × impact scoring, treatment plans, and risk owner workflow
- **Vendor risk assessments** with questionnaire responses and tiering
- **Audits** (external assessor view) with findings, requested evidence, and status
- **Incidents** with timelines, severity, post-mortems
- **Policies** with version history, owners, attestation tracking
- **Trainings** assigned to people, with completion tracking
- **Tasks** assigned to people across all of the above

The user is the head of security, a GRC analyst, an internal auditor, or an engineering owner assigned controls. They live in this product 4–8 hours per day. Density, keyboard ergonomics, and trust matter more than visual flair.

## STACK (fixed, do not substitute or add to without written justification)

- React 18 + Vite + TypeScript with `"strict": true`, `"noUncheckedIndexedAccess": true`, `"exactOptionalPropertyTypes": true`
- Tailwind CSS v4 via `@tailwindcss/vite` (single `@import "tailwindcss"` in `index.css`; no `tailwind.config.js` unless you extend the theme via CSS `@theme`)
- Framer Motion (used sparingly per the animation spec below)
- lucide-react
- Recharts
- React Router DOM v6 (using nested routes, `<Outlet/>`, and route-based modals via `useLocation().state.backgroundLocation`)
- clsx
- date-fns
- Zustand (justified: shared cross-page entity state with selectors; mandatory, do not roll your own)

No shadcn/ui. No Radix. No Headless UI. No cmdk. No react-hook-form. No Zod. No additional packages without writing a one-line justification in the README under `## Dependencies`. Build every UI primitive yourself.

## AESTHETIC

### Color tokens (declare as CSS variables in `index.css` under `:root` for light and `:root[data-theme="dark"]` for dark; reference everywhere via Tailwind arbitrary values or a small `@theme` block)

**Light theme:**

| Token | Value |
|---|---|
| `--bg-app` | `#fafaf9` |
| `--bg-surface` | `#ffffff` |
| `--bg-surface-2` | `#f5f5f4` |
| `--bg-overlay` | `rgba(24, 24, 27, 0.4)` |
| `--border-subtle` | `#e7e5e4` |
| `--border` | `#d6d3d1` |
| `--border-strong` | `#a8a29e` |
| `--text-primary` | `#18181b` |
| `--text-secondary` | `#52525b` |
| `--text-tertiary` | `#a1a1aa` |
| `--text-disabled` | `#d4d4d8` |
| `--accent` | `#1e293b` |
| `--accent-hover` | `#0f172a` |
| `--accent-fg` | `#ffffff` |
| `--focus-ring` | `#4f46e5` |
| `--success-bg` / `--success-fg` | `#ecfdf5` / `#047857` |
| `--warning-bg` / `--warning-fg` | `#fffbeb` / `#b45309` |
| `--danger-bg` / `--danger-fg` | `#fef2f2` / `#b91c1c` |
| `--info-bg` / `--info-fg` | `#eff6ff` / `#1d4ed8` |
| `--severity-critical` | `#991b1b` |
| `--severity-high` | `#c2410c` |
| `--severity-medium` | `#a16207` |
| `--severity-low` | `#4d7c0f` |

**Dark theme:** define a complete inverted palette. `--bg-app: #0a0a0a`, `--bg-surface: #131316`, `--bg-surface-2: #1c1c20`, `--border-subtle: #27272a`, `--border: #3f3f46`, `--text-primary: #fafafa`, `--text-secondary: #a1a1aa`, `--text-tertiary: #71717a`, `--accent: #e4e4e7`, `--accent-fg: #18181b`, status backgrounds at 12% opacity on dark, status fg colors lightened appropriately. Every page must look intentional in both themes — no "almost works in dark mode" leftovers.

### Typography

- `font-sans`: Inter, ui-sans-serif, system-ui, sans-serif
- `font-mono`: ui-monospace, "JetBrains Mono", Menlo, monospace
- Page title: 24px / 600
- Section title: 14–16px / 600
- Body: 13px (compact) or 14px (comfortable)
- Label / overline: 11px / 500 / `letter-spacing: 0.06em` / uppercase
- Numbers, dates, IDs: `font-variant-numeric: tabular-nums`
- Monospace for: IDs (e.g., `CTL-04219`), API keys, code, diff content

### Shape & spacing

- Radius: 8px on cards, 6px on inputs/buttons, 4px on chips/badges, 12px only on modal containers
- No shadows except `0 1px 2px rgb(0 0 0 / 0.04)` on overlays/popovers in light, `0 1px 2px rgb(0 0 0 / 0.5)` in dark
- 1px borders are the primary separator
- Density tokens: when `data-density="compact"`, table rows are 32px tall and card padding is 12px; when `comfortable`, 44px and 16px

## ANTI-PATTERNS — automatic fail if any appear

- Glassmorphism, neon, gradients beyond a single 1px hairline accent
- Glowing blobs, fake 3D, illustration mascots
- Emoji used as UI affordances (lucide icons only — emoji is acceptable only inside user-generated content like comment bodies)
- Drop shadows on cards or buttons
- Bouncy, spinning, or scale-pop animations
- Pill-shaped buttons (max-radius is 6px)
- Lorem ipsum, "Lorem", "Acme Widget", "Foo Bar"
- Marketing words: "Revolutionize", "Supercharge", "Unleash", "AI-powered magic", "The future of X", "Reimagine", "Game-changing"
- Generic stock SaaS phrases like "Built for teams" with no specificity
- `any`, `as any`, `@ts-ignore`, `@ts-expect-error` (except with a justifying comment that survives review)
- Unused imports, unused exports, unused variables
- Console errors or warnings in dev or build
- Components over 220 lines

## ARCHITECTURAL CONSTRAINTS

- All design tokens live in `src/index.css`
- All UI primitives are built by you and live under `src/components/ui/`. Required primitives: `Button`, `IconButton`, `Card`, `Badge`, `StatusDot`, `Avatar` (initials, deterministic color from name), `Input`, `Textarea`, `Select`, `Combobox`, `Checkbox`, `Switch`, `RadioGroup`, `Tabs`, `Tooltip`, `Popover`, `Dialog` (modal with focus trap), `Drawer` (right side panel), `Menu` (dropdown with keyboard nav), `Toast` (provider + `useToast`), `Progress`, `Skeleton`, `EmptyState`, `Pagination`, `DataTable` (generic, supports column config, sort, multi-select, density), `Kanban` (generic, drag-and-drop columns), `FilterBar`, `SavedViewsTabs`, `CommandPalette`, `KbdHint`
- State management: Zustand stores per domain — `useEntitiesStore`, `useUiStore` (theme, density, sidebar collapsed, command palette open), `useNotificationsStore`. No prop drilling more than 2 levels — read from store
- All entity mutations go through store actions, which update the relevant entity collections so other pages reflect changes immediately
- Mock data lives under `src/data/`, one file per entity type, with deterministic seeded generation where useful
- All TypeScript types live under `src/types/` and use discriminated unions for any entity with a `status` field. Use exhaustive `switch` on status with a `never` catch
- Each page is one component file under `src/pages/`. Detail panels and complex page-internal pieces live alongside as siblings under `src/pages/<area>/`
- Routing: React Router v6 nested routes with a `<AppLayout>` parent route. Route-based modals via `useLocation().state.backgroundLocation` so `/app/risks/new` opens the new-risk modal over `/app/risks`
- URL state sync: filter chips, sort, view mode, and search query for every list page MUST sync to query params using a `useUrlState` hook you write. Reloading the page restores the exact view
- Lazy-load every page route via `React.lazy` + `<Suspense fallback={<Skeleton/>}>`
- Error boundary per route with a useful fallback (not a generic "Something went wrong")
- No file exceeds 220 lines. Split when it gets close

## DOMAIN MODEL — implement these types exactly

```ts
type ID = string;
type ISO = string;          // ISO 8601 timestamp

type FrameworkKey = "soc2" | "iso27001" | "hipaa" | "gdpr" | "pci_dss";
type ControlStatus = "not_started" | "in_progress" | "implemented" | "needs_review" | "failing";
type EvidenceStatus = "current" | "expiring_soon" | "expired" | "missing";
type RiskStatus = "identified" | "assessed" | "mitigating" | "accepted" | "closed";
type VendorTier = "critical" | "high" | "medium" | "low";
type AuditState = "scoping" | "fieldwork" | "remediation" | "issued" | "closed";
type IncidentSeverity = "sev1" | "sev2" | "sev3" | "sev4";
type IncidentState = "open" | "investigating" | "mitigated" | "resolved" | "closed";
type PolicyState = "draft" | "in_review" | "approved" | "published" | "retired";
type TaskState = "todo" | "in_progress" | "blocked" | "in_review" | "done";

// Entities should also include: id, createdAt, updatedAt, createdBy (Person id),
// and an `activity: ActivityEvent[]` array for the detail-page audit trail.
```

Every entity has an `activity` array. Every mutation through a store action appends an `ActivityEvent` to the affected entity AND to the global activity feed. This is what powers the dashboard activity feed and per-entity history tabs.

## PAGES — build all 15

### 1. Landing (`/`)

Full marketing page. Real copy, no placeholders.

- Top nav: wordmark "HelixGRC", links (Platform · Frameworks · Customers · Pricing · Docs), `Sign in`, `Book a demo`
- Hero: headline `"The control plane for your compliance program."` Subhead about consolidating SOC 2, ISO 27001, and HIPAA into one workspace with continuous evidence collection. Primary CTA `Book a demo`, secondary `Open live demo` (links to `/app`). Right side: a static but pixel-correct mini "Controls" table rendered in real HTML — not an image — showing 5 controls with status badges and framework chips
- Customer logo strip: 7 fake-but-plausible B2B logos as styled wordmarks
- "Problems we solve": 3 columns (Evidence chaos, Audit panic, Risk register that nobody updates) with specific 2-sentence descriptions
- Platform feature grid: 8 cards (Frameworks, Controls, Evidence, Risks, Vendors, Audits, Incidents, Policies). Each has icon + one-line value prop + 3-bullet sub-list
- Continuous evidence section: a static visualization showing "Source → Collector → Control" with hairline connectors
- Compliance badge row: SOC 2 Type II, ISO 27001, HIPAA, GDPR, PCI-DSS, CSA STAR — each as a bordered chip with icon
- Customer quote card (one real-looking pull-quote from a fictional Head of Security at a named-sounding fintech)
- Pricing: 3 tiers (Growth / Scale / Enterprise) with specific feature lists, "Scale" marked "Most popular"
- FAQ: 8 collapsible questions with substantive answers covering implementation time, auditor access, evidence retention, SSO, on-prem, data residency, pricing model, migration from competitors
- Footer with 4 columns + small wordmark + SOC 2 / ISO badge row

### 2. Overview (`/app`)

- Page title `Overview`, period selector (Last 7 days / Last 30 days / Last quarter / YTD / Custom), refresh button with last-updated timestamp
- KPI strip (7 cards): Open findings, Controls failing, Evidence expiring (next 30 days), Open risks (high+), Vendors due for review, SLA breaches, Active incidents. Each card has the metric, a delta vs. previous period, and a 30-day sparkline rendered with Recharts
- Two-column section: left = "Control health by framework" — stacked horizontal bars per framework showing implemented / in progress / failing counts; right = "Risk heat map" — 5×5 likelihood × impact grid with cell counts and color intensity from severity tokens
- "My tasks" — table of the 8 tasks assigned to the current user (current user is hardcoded as one of the People)
- "Recent activity" — last 20 activity events with icon, actor avatar, action sentence, entity link, timestamp (relative)
- "Upcoming audit milestones" — list of next 5 audit milestones with date, audit name, owner

### 3. Frameworks (`/app/frameworks`)

- Grid of framework cards (one per FrameworkKey). Each card: framework name, version, controls total, % implemented (progress bar), last assessment date, next audit date, owner
- Clicking a card → `/app/frameworks/:key`

### 4. Framework detail (`/app/frameworks/:key`)

- Header: framework name, version selector, "Export status report" button
- Stat strip: total controls, implemented, in progress, needs review, failing, not started
- Sectioned list: framework's logical sections (e.g. for SOC 2: CC1 Control Environment, CC2 Communication, CC3 Risk Assessment, …, CC9 Risk Mitigation). Each section is collapsible and contains its controls in a compact table: control ID, name, status badge, owner avatar, evidence count, last reviewed
- Right side panel opens when a control row is clicked, showing full control detail (do NOT navigate away)

### 5. Controls library (`/app/controls`)

- Filter bar: search, framework multi-select, status multi-select, owner multi-select, evidence-status multi-select
- Saved views tabs: "All", "My controls", "Failing", "No evidence", and any custom saved views (start with 2 seed saved views)
- View toggle: Table / Board (kanban grouped by status)
- DataTable (default): checkbox column for multi-select, ID, Name, Frameworks (chip stack), Status, Owner, Evidence count, Last reviewed, Next review. Column visibility configurable via column menu. Sort on any header
- Bulk actions when rows selected: Reassign owner, Mark needs review, Archive — each opens a confirmation dialog
- Kanban view: 5 columns matching ControlStatus. Drag a card to change status (optimistic update through store; activity event appended)
- New control button → opens route-based modal (`/app/controls/new`) over the list page

### 6. Control detail (right side drawer, not its own page)

Reachable from controls library row click and from framework detail click. The drawer is at least 560px wide.

- Header: ID (monospace), name, status badge, owner avatar, close (Esc)
- Tabs: Overview · Evidence · Mappings · Activity · Comments
- Overview: description, implementation guidance, test procedure, owner (inline editable Combobox), review cadence, last reviewed, next review (inline editable date)
- Evidence tab: list of evidence items with type icon, name, status, last collected, next due. Add evidence button
- Mappings tab: which framework requirements this control satisfies (chips grouped by framework)
- Activity: the entity's `activity` array, vertical timeline
- Comments: threaded comments with `@mention` picker. Picker is a Combobox with keyboard navigation. Mentions render as styled tokens, not raw text

### 7. Evidence (`/app/evidence`)

- Filter bar: search, type, framework, status, owner
- View toggle: Table / Calendar (Calendar groups items by their `next_due` date in a month grid — items appear as compact rows under each day)
- Table columns: name, type, controls (chip stack of control IDs), status, last collected, next due, owner, source
- Empty state per filter combination (e.g. "No expiring evidence in the next 30 days for SOC 2")

### 8. Risks (`/app/risks`)

- Filter bar: search, status, owner, framework, severity range
- Saved views tabs
- View toggle: Table / Heat map (5×5 grid; clicking a cell filters the table to that cell)
- Table: ID, title, owner, likelihood, impact, inherent score, residual score, treatment, status, next review
- "New risk" route modal at `/app/risks/new` with a 4-step wizard (Identify → Assess → Treat → Review). Fields conditionally show based on treatment type (Mitigate / Accept / Transfer / Avoid). Autosave draft to Zustand every change; restoring the modal restores the draft

### 9. Risk detail (right drawer from row click)

- Same drawer pattern as control detail
- Tabs: Overview · Treatment · Linked controls · Activity · Comments
- Treatment tab shows the treatment plan and an editable list of mitigating actions with assignees and due dates

### 10. Vendors (`/app/vendors`)

- Filter bar: category, tier, status, owner
- View toggle: Grid / Table
- Card or row: vendor name, category, tier badge, monthly spend (tabular), contract renewal date with relative tag (e.g. "Renews in 23 days") in warning color if within 30 days, owner avatar, questionnaire completion percentage
- 12 seeded vendors using real-sounding B2B names: AWS, Datadog, Snowflake, Okta, Figma, Slack, GitHub, Stripe, HubSpot, Notion, Vercel, Linear

### 11. Vendor detail (`/app/vendors/:id` as a full page, not a drawer — vendor detail is too dense for a drawer)

- Header: vendor name, tier badge, owner, "Send questionnaire" button
- Tabs: Profile · Questionnaire · Contracts · Risks · Activity
- Profile: contact info, services, data they process, data residency
- Questionnaire: a list of 12 question categories with completion progress; clicking opens an in-page accordion of questions and responses with severity-colored response indicators
- Contracts: list of contracts with start/end dates and renewal status
- Risks: any Risks linked to this vendor

### 12. Audits (`/app/audits`)

- Tabs by AuditState
- Table: name, framework, state, lead auditor (external), assigned internal owner, scope window, open findings count, requested evidence completion %, next milestone
- Clicking a row → `/app/audits/:id` (full page, since audit detail is dense)

### 13. Audit detail (`/app/audits/:id`)

- Header with state stepper showing the AuditState progression with current step highlighted and timestamps for completed steps
- Tabs: Overview · Findings · Evidence requests · Timeline · Files
- Findings tab: list of findings with severity, control affected, response, remediation due date, status
- Evidence requests tab: kanban of requested evidence items by status (Requested → Provided → Accepted → Rejected). Drag-and-drop between columns
- Timeline tab: vertical chronological log of every action taken on this audit

### 14. Incidents (`/app/incidents`)

- Filter bar: severity, state, owner, date range
- View toggle: Table / Timeline (chronological, grouped by day, with severity-colored markers)
- Table: ID, title, severity, state, owner, detected at, time-to-mitigate, time-to-resolve
- Incident detail in a full page at `/app/incidents/:id`: state machine visualization across the top (Open → Investigating → Mitigated → Resolved → Closed) with timestamps; tabs for Overview · Timeline · Affected · Post-mortem · Activity

### 15. Policies, Trainings, Tasks, People, Reports, Settings

For prompt economy these are described compactly but must be fully implemented:

- **Policies** (`/app/policies`): table grouped by category. Each policy has versions; opening one shows a version dropdown and a two-column diff view between any two selected versions (a real text diff — at minimum, line-level with added/removed markers in success/danger backgrounds). Policy detail also has approvers list with approval status icons
- **Trainings** (`/app/trainings`): table of trainings with completion rates; clicking opens a drawer with per-person completion status
- **Tasks** (`/app/tasks`): primary view is a Kanban (To do / In progress / Blocked / In review / Done) across all entities. Cards show task title, entity link (e.g. "CTL-04219"), assignee avatar, due date, priority. Drag-and-drop moves between columns and dispatches a store action. Alternate Table view available. Filter by assignee, priority, entity type, due-range
- **People** (`/app/people`): grid of 15 people, each showing avatar (initial-based), name, role, department, # of assigned controls, # of open tasks. Click → drawer with their assignment list
- **Reports** (`/app/reports`): list of 6 standard reports (Control status by framework, Risk register, Evidence status, Vendor risk summary, Open findings, Activity audit). Clicking a report renders a printable report view with a `@media print` stylesheet — when the user hits Print or ⌘P, the sidebar, header, and any non-print chrome are hidden; tables expand fully
- **Settings** (`/app/settings`): left sub-nav with 9 panels: Organization · Members · Roles & permissions · Frameworks enabled · Integrations · Notifications · API keys · SSO · Billing. Each panel has real forms with real-looking field labels, switches, and a sticky `Save changes` bar that activates when the panel is dirty. API keys panel shows masked keys with reveal and copy-to-clipboard

## NAVIGATION

### Sidebar (240px expanded, 56px collapsed, mobile = overlay drawer)

- Workspace switcher at top: colored 24px tile (deterministic from workspace name), "Helix Demo, Inc.", chevron
- Section header `WORKSPACE` (label style)
- Nav items with lucide icons: Overview, Tasks (with assigned-to-me count badge), Frameworks, Controls, Evidence, Risks, Vendors, Audits, Incidents, Policies, Trainings, People, Reports
- Section header `ADMIN`
- Nav items: Settings, Help
- Bottom: usage card ("Scale plan · 11,420 / 15,000 evidence items") + user row (avatar + name + role) with a chevron opening a menu (Profile, Switch workspace, Sign out)
- Collapse/expand button. Collapsed state shows icons only with tooltips on hover

### Top header (56px)

- Left: hamburger (mobile only), breadcrumb that reflects route hierarchy (e.g. `Frameworks / SOC 2 / CC6 Logical & Physical Access`)
- Center: command palette trigger button styled as a wide input (240–480px wide). Reads `Search controls, risks, vendors…  ⌘K`. Clicking or pressing ⌘K opens the real command palette
- Right: theme toggle (sun / moon / monitor icons), density toggle (rows icon), notifications bell with unread dot, user avatar with dropdown menu

## COMMAND PALETTE (⌘K)

This is mandatory and must actually work. Not a styled placeholder.

- Opens on ⌘K / Ctrl+K from anywhere, also from the header trigger
- Modal overlay, vertically centered on desktop, full-height sheet on mobile
- Input at top with placeholder `Search or jump to…`. Below: results list
- Default state (empty query): show three sections — `Recent` (last 5 entities visited, persisted in Zustand), `Quick actions` (Create control, Create risk, Open today's tasks, Toggle theme, Toggle density), `Navigation` (all main routes)
- Typing filters across: entities (controls, risks, vendors, audits, incidents, policies, people, evidence), navigation routes, and actions
- Fuzzy matching: implement a small fuzzy ranker (substring + token-prefix bonus + character-distance penalty). No external library
- Scoped queries: typing `risk:` or `>` etc. scopes the search. Document at least `>` for actions, `#` for entities, `/` for navigation
- Keyboard: ↑↓ to navigate, Enter to select, Esc to close, ⌘+1..9 selects first 9 results directly
- Selecting an entity navigates to its route or opens its drawer
- Selecting an action invokes it (some actions like "Create risk" navigate to the route modal)
- Recent items, last selection, and search history persist across sessions via `localStorage` (hydrated through Zustand persist middleware)

## INTERACTIONS REQUIRED (every one of these must work)

1. Theme toggle: light / dark / system. System mode tracks `prefers-color-scheme` via `matchMedia` listener
2. Density toggle: comfortable / compact, persisted
3. Sidebar collapse / expand, persisted
4. Mobile sidebar drawer with backdrop, opens/closes, traps focus when open, Esc closes
5. Every list page: search input filters in real time (debounced 150ms), filter chips toggle, sort works, URL syncs
6. Saved views tabs: switching tab updates filter set; "Save current view" creates a new saved view persisted in store
7. Bulk select on Controls table with shift-click range selection and ⌘-click add/remove; selection bar appears at bottom with action buttons
8. Drag-and-drop kanban on Controls board, Tasks board, Audit evidence-requests board. Use `framer-motion`'s `Reorder` or native HTML5 DnD; either is fine but it must be smooth and update store
9. Inline editing of owner and dates in Control detail drawer (Combobox + date input), optimistic update
10. Multi-step wizard for "New risk": 4 steps, validation per step (cannot advance with invalid), conditional fields based on treatment type, draft autosave, summary review screen, submit creates the risk in store and closes the modal
11. Route-based modals: `/app/risks/new`, `/app/controls/new`, `/app/vendors/new` open OVER the list page. Closing returns to the list. Direct navigation to these URLs also works (opens modal over the list page)
12. Right-side drawer pattern for Control and Risk detail. Multiple drawers do NOT stack — opening another replaces. Esc closes. URL reflects open drawer (`?drawer=control:CTL-04219`)
13. Approval/state actions append activity events to the entity and to the global feed
14. Threaded comments with `@mention` picker that filters People; selecting inserts a chip; Enter at end of comment submits
15. Notifications panel: opens as a Popover from the bell. Items grouped by date (Today / Yesterday / Earlier). Mark as read individually or all. Unread count on the bell
16. Toasts: appear bottom-right, auto-dismiss 4s, stack up to 3, success/info/warning/error variants. Used after bulk actions, after creating an entity, after errors
17. Empty states: every list shows a real empty state (illustration via lucide icon, headline, supporting copy, CTA) when its filtered result is empty
18. Loading states: every async-feeling action (filter change, search) shows a skeleton or subtle spinner; first-render of each route shows a route-level skeleton via Suspense fallback
19. Error boundaries: throw a test error from a hidden dev-only button to verify each route boundary works
20. Print: navigate to a Report and ⌘P produces a clean print layout
21. Keyboard shortcuts (real, with conflict handling — ignore when focus is in an input):
    - `?` opens shortcuts help dialog
    - `g o` Overview, `g c` Controls, `g r` Risks, `g v` Vendors, `g t` Tasks, `g a` Audits, `g i` Incidents, `g p` Policies, `g s` Settings (each is a two-key sequence with a 1.5s window)
    - `c` create (context-aware: on Risks → new risk; on Controls → new control; on Vendors → new vendor)
    - `/` focuses page search
    - `[` toggles sidebar
    - `Esc` closes top-most overlay (drawer → modal → palette)
    - All shortcuts shown in the help dialog grouped by category
22. Skip-to-content link, only visible on focus, jumps past sidebar and header

## STATE MANAGEMENT (Zustand, required structure)

- `useUiStore`: theme, resolvedTheme, density, sidebarCollapsed, commandPaletteOpen, openDrawer, toasts, notifications, savedViews, recentEntities, urlState helpers
- `useEntitiesStore`: normalized collections — `controls`, `evidence`, `risks`, `vendors`, `audits`, `incidents`, `policies`, `trainings`, `tasks`, `people`, `frameworks`, `activity`. All mutations append to `activity` and to the affected entity's `activity` array
- Persist `useUiStore` (theme, density, sidebarCollapsed, savedViews, recentEntities) to localStorage. Hydrate on mount. Persist must not flash wrong theme on first paint — set `data-theme` from a tiny inline script in `index.html` reading `localStorage` before React mounts
- Selectors: provide memoized selectors for common derived data (e.g. `selectFailingControls`, `selectMyTasks(personId)`, `selectControlsByFramework(frameworkKey)`)
- No direct mutation. All updates via store actions that return void

## ACCESSIBILITY REQUIREMENTS (will be spot-checked)

- Every interactive element is keyboard-reachable in a sensible order
- Focus is always visible (2px ring using `--focus-ring`)
- Modal and drawer trap focus, restore focus on close, close on Esc
- All icon-only buttons have `aria-label`
- DataTable has `role="table"`, proper `role="row"`, `aria-sort` on sortable headers
- Combobox uses correct ARIA pattern (`role="combobox"`, `aria-expanded`, `aria-activedescendant`)
- Toasts use `role="status"` (info/success) or `role="alert"` (warning/error)
- Color contrast ≥ 4.5:1 for body text in both themes
- `prefers-reduced-motion: reduce` disables all non-essential animation
- Skip-to-content link as described above
- Screen-reader-only text class (`.sr-only`) defined and used where needed (e.g. "Loading…" during skeleton renders)

## MOCK DATA (in `src/data/`, one file per entity)

Generate the following volumes, all internally consistent (a risk's `linked_controls` must reference real controls; an audit's `findings` must reference real controls; evidence linked to controls must be reflected in those controls' evidence count):

- **People**: 15, with names from varied origins, real-sounding roles (e.g. Head of Security, GRC Analyst, Staff SRE, Engineering Manager, IT Operations Lead, Legal Counsel), departments, and deterministic initial-avatar colors derived from name hash. One person flagged `isCurrentUser: true`
- **Frameworks**: 5 with realistic structure. SOC 2 must include CC1–CC9 categories with at least 60 controls distributed across them. ISO 27001 must include Annex A control families A.5–A.18 with at least 50 controls. HIPAA must include Administrative, Physical, Technical Safeguards. GDPR and PCI-DSS with reasonable structure
- **Controls**: 120+ controls in the library. Each maps to 1–3 frameworks via `framework_requirements`. Statuses distributed realistically: ~55% implemented, ~20% in progress, ~10% needs review, ~8% failing, ~7% not started
- **Evidence**: 220+ items across types (screenshot, configuration export, policy doc, log sample, attestation, report, ticket). Each links to 1–4 controls. Realistic next-due dates spread across the next 90 days, with ~25 expiring in the next 30
- **Risks**: 35 risks with titles like "Inadequate logging on customer-data services", "Third-party SaaS without DPA in place", "Delayed access-revocation on offboarded employees". Distributed across statuses and severities
- **Vendors**: 12, as named above. Each with category (Cloud infra, Observability, Auth, Design, Communication, Source control, Payments, Marketing, Productivity, Hosting, Dev tools), tier, monthly spend, contract start/end, questionnaire completion %
- **Audits**: 6 audits — 2 in fieldwork (SOC 2 Type II 2026, ISO 27001 surveillance), 1 in scoping (HIPAA 2026), 1 in remediation, 1 issued, 1 closed. Each with realistic findings count and evidence-request progress
- **Incidents**: 25 spanning the last 9 months. Distributed across severities and states. Mix of incident titles that sound real: "Brief degradation in API auth path", "Unauthorized read on staging bucket discovered by routine review", "Vendor outage affecting customer notifications"
- **Policies**: 18 policies (Information Security Policy, Acceptable Use, Access Control, Incident Response, Vendor Management, Data Retention, BYOD, Encryption, Vulnerability Management, etc.). Each with 2–4 versions and realistic version notes
- **Trainings**: 10 trainings (Security awareness, Phishing, HIPAA, GDPR basics, Secure coding, Incident reporting, etc.) with assignment lists and completion percentages
- **Tasks**: 60+ tasks distributed across states and assignees, each linked to an entity (control, risk, vendor, audit finding, evidence)
- **Activity**: derive most activity from the entities above. Plus 90 days of dated background activity events for time-series and trend visualizations
- **Saved views**: 2 seed saved views per list page

Do NOT inline arrays of this size inside page components. Keep them in `src/data/` and import.

## ANIMATION SPEC (Framer Motion, used minimally)

- Route transition: 180ms opacity 0→1 + 4px translateY. No exit animation (instant unmount is fine)
- Drawer slide: 200ms ease, transform-only
- Modal: 150ms opacity for backdrop, 180ms scale 0.98→1.00 + opacity for the content
- Toast: 200ms enter slide-up, 200ms exit fade
- Kanban drag: framer-motion's `layout` for sibling reflow; dragged item gets `scale: 1.02` only, no shadow change
- Sidebar collapse: 180ms width transition
- No spinning loaders (use `Skeleton` instead). One exception: small inline 12px spinner allowed in buttons during submit
- Respect `prefers-reduced-motion`: reduce all durations to 0, keep state changes

## OUTPUT FORMAT

Begin with these install commands in one fenced block:

```
npm create vite@latest helixgrc -- --template react-ts
cd helixgrc
npm install
npm install tailwindcss @tailwindcss/vite framer-motion lucide-react recharts react-router-dom clsx date-fns zustand
npm run dev
```

Then output every file in its own fenced block. First line of each block must be a comment with the file path (`// file: path` for TS/TSX, `/* file: path */` for CSS, `<!-- file: path -->` for HTML). Recommended order:

1. `package.json`
2. `tsconfig.json`, `tsconfig.node.json`
3. `vite.config.ts`
4. `index.html` (include the pre-mount theme script)
5. `src/index.css` (tokens, base, density, print)
6. `src/main.tsx`
7. `src/types/*`
8. `src/data/*`
9. `src/stores/*`
10. `src/hooks/*` (`useUrlState`, `useFuzzyMatch`, `useKeyboardShortcut`, `useFocusTrap`, etc.)
11. `src/components/ui/*`
12. `src/components/layout/*`
13. `src/components/command/*` (command palette)
14. `src/components/charts/*`
15. `src/components/grc/*` (domain-specific reusable bits — status chips, severity dots, framework chips, risk score badge, etc.)
16. `src/pages/*`
17. `src/App.tsx`
18. `README.md`

Every file complete. No `// … rest of component`. No abbreviation. No "left as an exercise". If you run out of generation budget mid-output, stop at a clean file boundary and end with: `CONTINUE: next file is <path>`. The user will prompt you to resume.

## VERIFICATION LOOP (do not skip)

After generating all files:

1. `npm install` — clean, no peer-dep warnings
2. `npm run build` — zero TypeScript errors, zero warnings, no `any` in source
3. `npm run dev` — server starts cleanly, no runtime warnings in the console on first paint
4. Walk through and verify:
   - Every sidebar item navigates correctly; breadcrumb updates
   - Theme toggle persists across reload, no flash of wrong theme
   - Density toggle persists and visibly changes table row height
   - ⌘K opens the palette; typing filters; ↑↓ navigates; Enter selects; Esc closes; recent items persist across reload
   - Controls library: search, filters, sort, saved views, column visibility, bulk select, bulk reassign — all work
   - Kanban DnD on Controls board moves cards and persists in store (visible on Table view too)
   - New Risk wizard: cannot advance with invalid fields, conditional fields appear/disappear, summary screen shows correct values, submit creates a risk that appears in the table
   - Route modal `/app/risks/new` opens over the list; direct navigation to that URL also works
   - Control drawer: inline edit of owner updates the Controls table cell and appends an activity event visible on the Activity tab
   - Comments with `@mention`: picker filters People, selection inserts chip, comment submits and appears in thread
   - Notifications panel: marks read individually and all, count updates
   - Reports → ⌘P: print preview shows clean layout, no sidebar / header
   - At 380px width: sidebar collapses to overlay, layout remains usable, command palette becomes a full sheet
   - Keyboard shortcuts: `?` opens help, `g c` jumps to Controls, `/` focuses search, `[` toggles sidebar, `Esc` closes overlays in correct order
   - Tab through the Overview page with sidebar open and verify focus order is sensible and focus is always visible
   - Throw a test error from a dev-only hidden button and verify the route error boundary catches and renders the fallback
5. Fix every issue. Re-run until green.

Do not declare the build done until verification passes.

## FINAL REPORT (required at the end of generation)

After the last file, output a fenced report containing:

- Folder tree (`src/` two levels deep)
- Total file count and total source line count
- Build output sizes (JS / CSS, gzipped)
- A table of every keyboard shortcut implemented
- A table of every Zustand store action implemented
- Any deviations from this spec and the reasoning
- Anything left for a follow-up pass

Begin.
