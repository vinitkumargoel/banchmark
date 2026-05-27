# 12 — Landing / marketing page

**Type:** AFK

## Parent PRD

[`PROPMT.md`](../PROPMT.md) — *HelixGRC — Level 10 Frontend Build Prompt*

## What to build

The full marketing page at `/` with real copy and no placeholders. It is largely independent of the `/app`
product surface — it only needs the design tokens and primitives — so it can be built in parallel with the
domain slices.

See PRD page 1 and the *ANTI-PATTERNS* list.

## Acceptance criteria

- [x] Top nav: wordmark "HelixGRC", links (Platform · Frameworks · Customers · Pricing · Docs), `Sign in`, `Book a demo`.
- [x] Hero with the exact headline "The control plane for your compliance program.", a subhead about consolidating SOC 2 / ISO 27001 / HIPAA, primary CTA `Book a demo`, secondary `Open live demo` linking to `/app`, and a pixel-correct mini "Controls" table rendered in real HTML (5 controls with status badges + framework chips) — not an image.
- [x] Customer logo strip (7 fake-but-plausible B2B wordmarks); "Problems we solve" 3 columns with specific 2-sentence descriptions.
- [x] Platform feature grid of 8 cards (Frameworks, Controls, Evidence, Risks, Vendors, Audits, Incidents, Policies), each icon + one-line value prop + 3-bullet sub-list.
- [x] Continuous-evidence section (Source → Collector → Control with hairline connectors); compliance badge row (SOC 2 Type II, ISO 27001, HIPAA, GDPR, PCI-DSS, CSA STAR as bordered chips); a customer pull-quote card.
- [x] Pricing: 3 tiers (Growth / Scale / Enterprise) with specific feature lists, "Scale" marked "Most popular".
- [x] FAQ: 8 collapsible questions with substantive answers (implementation time, auditor access, evidence retention, SSO, on-prem, data residency, pricing model, competitor migration).
- [x] Footer with 4 columns + small wordmark + SOC 2 / ISO badge row.
- [x] No anti-patterns (no gradients/neon/glassmorphism, no lorem ipsum, no banned marketing buzzwords); looks intentional in both themes; build clean.

## Blocked by

- Blocked by [Task 02](02-ui-primitive-library.md) (Button, Card, Badge, etc.).

## PRD sections addressed

- PAGE 1 (Landing)
- ANTI-PATTERNS
