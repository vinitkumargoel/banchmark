import { ChevronRight, ShieldCheck, FolderKanban, AlertTriangle, ReceiptText, ClipboardCheck, Siren, FileText } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const features = [
  ["Frameworks", ShieldCheck, "Track overlapping requirements across SOC 2, ISO 27001, HIPAA, GDPR, and PCI-DSS."],
  ["Controls", ShieldCheck, "Map one internal control to many framework requirements and keep operating evidence attached."],
  ["Evidence", FolderKanban, "Collect screenshots, configs, attestations, and tickets on a predictable cadence."],
  ["Risks", AlertTriangle, "Score risks, link controls, and manage treatment plans without leaving the workspace."],
  ["Vendors", ReceiptText, "Run vendor reviews with tiering, questionnaire progress, and renewal visibility."],
  ["Audits", ClipboardCheck, "Give assessors a clear view of findings, requests, milestones, and evidence readiness."],
  ["Incidents", Siren, "Keep severity, timelines, post-mortems, and corrective actions tied back to control owners."],
  ["Policies", FileText, "Version policies, compare revisions, and show approver state without a separate wiki."],
] as const;

const faqs = [
  ["How long does implementation take?", "Teams with a current control inventory are usually live in two to four weeks. The main variable is how quickly evidence owners can confirm sources and review cadences."],
  ["Can auditors work directly in HelixGRC?", "Yes. Audit detail pages are designed for external assessor collaboration, including findings, evidence requests, and milestone tracking."],
  ["How long is evidence retained?", "Retention is configurable by workspace. Most customers keep operational evidence for one year and audit artifacts for at least seven years."],
  ["Does it support SSO?", "Yes. SAML SSO and SCIM live under Settings, with environment-specific test controls before rollout."],
  ["Do you offer on-prem deployments?", "Enterprise plans can run in isolated customer environments when contractual or regulatory needs require that operating model."],
  ["How does data residency work?", "Regional data controls are handled per workspace. Vendor, audit, and evidence records can reflect local retention and residency notes."],
  ["What is the pricing model?", "Pricing is based on program scope and operator seats, with higher tiers adding auditor access, automation scale, and environment isolation."],
  ["Can we migrate from Vanta or Drata?", "Yes. Most migrations begin with controls, policies, evidence sources, and vendor inventories, then map historical audit artifacts."],
] as const;

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="text-lg font-semibold">HelixGRC</Link>
        <nav className="hidden gap-6 text-sm text-[var(--text-secondary)] md:flex">
          <a href="#platform">Platform</a>
          <a href="#frameworks">Frameworks</a>
          <a href="#customers">Customers</a>
          <a href="#pricing">Pricing</a>
          <a href="#docs">Docs</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/app" className="text-sm text-[var(--text-secondary)]">Sign in</Link>
          <Button>Book a demo</Button>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-16 px-6 pb-20 pt-8">
        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-2xl">
            <div className="label mb-4">Unified governance, risk, and compliance</div>
            <h1 className="mb-4 text-5xl font-semibold tracking-[-0.04em]">The control plane for your compliance program.</h1>
            <p className="mb-6 text-lg leading-8 text-[var(--text-secondary)]">
              Consolidate SOC 2, ISO 27001, and HIPAA into one operating workspace with continuous evidence collection, control ownership, and audit-ready reporting.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button>Book a demo</Button>
              <Link to="/app"><Button tone="secondary">Open live demo</Button></Link>
            </div>
          </div>
          <Card className="overflow-hidden p-0">
            <div className="border-b border-[var(--border-subtle)] px-4 py-3 text-sm font-semibold">Controls</div>
            <div className="grid grid-cols-[1.1fr_0.7fr_0.7fr] gap-x-3 gap-y-2 px-4 py-4 text-sm">
              <div className="label">Name</div><div className="label">Framework</div><div className="label">Status</div>
              {["Access reviews", "Secrets rotation", "Evidence retention", "Vendor renewals", "Incident escalation"].map((item, index) => (
                <Fragment key={item}>
                  <div className="font-medium">{item}</div>
                  <div className="text-[var(--text-secondary)]">{["SOC 2", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS"][index]}</div>
                  <div><Badge value={["implemented", "needs_review", "implemented", "in_progress", "failing"][index]!} /></div>
                </Fragment>
              ))}
            </div>
          </Card>
        </section>

        <section id="customers" className="grid gap-5">
          <div className="label">Trusted by security teams with real operating cadence</div>
          <div className="grid gap-4 text-xl font-semibold text-[var(--text-secondary)] md:grid-cols-4 xl:grid-cols-7">
            {["Northspur", "Ledgerlane", "Tessel", "HarborPay", "AxiomOps", "Pinegrid", "Fieldnote"].map((logo) => (
              <div key={logo} className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] px-4 py-5">{logo}</div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            ["Evidence chaos", "Replace spreadsheets, screenshots in chat, and calendar reminders with scheduled evidence owners and linked controls."],
            ["Audit panic", "Give auditors a live operating model instead of a last-minute export assembled the week before fieldwork starts."],
            ["Risk register drift", "Keep risks connected to controls, owners, and treatment work so the register stays active instead of decorative."],
          ].map(([title, copy]) => (
            <Card key={title}>
              <div className="mb-2 text-lg font-semibold">{title}</div>
              <p className="text-sm text-[var(--text-secondary)]">{copy}</p>
            </Card>
          ))}
        </section>

        <section id="platform" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map(([title, Icon, copy]) => (
            <Card key={title} className="grid gap-3">
              <Icon className="size-5 text-[var(--text-secondary)]" />
              <div className="text-base font-semibold">{title}</div>
              <p className="text-sm text-[var(--text-secondary)]">{copy}</p>
              <ul className="grid gap-2 text-sm text-[var(--text-secondary)]">
                <li>Assigned owners with activity history</li>
                <li>Filtered views that restore on reload</li>
                <li>Evidence, comments, and audit context in one place</li>
              </ul>
            </Card>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card className="grid gap-6">
            <div className="title-section">Continuous evidence</div>
            <div className="grid gap-3 text-sm text-[var(--text-secondary)]">
              {["Source", "Collector", "Control"].map((label, index) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-24 rounded-[var(--radius-control)] border border-[var(--border)] px-3 py-2">{label}</div>
                  {index < 2 ? <ChevronRight className="size-4 text-[var(--text-tertiary)]" /> : null}
                  {index === 0 ? <span>AWS Config, Okta, GitHub, Datadog</span> : null}
                  {index === 1 ? <span>Helix collectors, ticket imports, owner attestations</span> : null}
                  {index === 2 ? <span>Mapped controls with review cadence and audit evidence history</span> : null}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {["SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS", "CSA STAR"].map((badge) => (
                <span key={badge} className="rounded-[var(--radius-chip)] border border-[var(--border)] px-2 py-1 text-xs">{badge}</span>
              ))}
            </div>
          </Card>
          <Card>
            <div className="label mb-3">Customer quote</div>
            <blockquote className="text-xl font-medium leading-8">
              “HelixGRC gave us a single operating model for controls, evidence, and audits. Our external assessor stopped asking for spreadsheet exports after week one.”
            </blockquote>
            <div className="mt-4 text-sm text-[var(--text-secondary)]">Mara Levine, Head of Security at HarborPay</div>
          </Card>
        </section>

        <section id="pricing" className="grid gap-4 lg:grid-cols-3">
          {[
            ["Growth", ["Up to 2 frameworks", "Control and evidence library", "Core reporting"], false],
            ["Scale", ["All core modules", "Command palette and saved views", "Auditor collaboration"], true],
            ["Enterprise", ["Regional data controls", "Custom evidence collectors", "Dedicated environment options"], false],
          ].map(([tier, items, featured]) => (
            <Card key={String(tier)} className={featured ? "border-[var(--border-strong)]" : undefined}>
              <div className="mb-2 flex items-center justify-between">
                <div className="text-xl font-semibold">{String(tier)}</div>
                {featured ? <Badge value="Most popular" tone="info" /> : null}
              </div>
              <div className="mb-4 text-sm text-[var(--text-secondary)]">Built for teams running an active compliance program.</div>
              <ul className="grid gap-2 text-sm">
                {(items as string[]).map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </Card>
          ))}
        </section>

        <section className="grid gap-3">
          <div className="title-section">FAQ</div>
          {faqs.map(([question, answer]) => (
            <Card key={question}>
              <div className="mb-2 text-base font-semibold">{question}</div>
              <p className="text-sm text-[var(--text-secondary)]">{answer}</p>
            </Card>
          ))}
        </section>
      </main>

      <footer className="border-t border-[var(--border-subtle)] px-6 py-10">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
          {["Platform", "Resources", "Company", "Legal"].map((group) => (
            <div key={group}>
              <div className="mb-3 text-sm font-semibold">{group}</div>
              <div className="grid gap-2 text-sm text-[var(--text-secondary)]">
                <span>Overview</span><span>Frameworks</span><span>Pricing</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-wrap items-center justify-between gap-3 text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">HelixGRC</span>
          <div className="flex gap-2">
            <span className="rounded-[var(--radius-chip)] border border-[var(--border)] px-2 py-1">SOC 2</span>
            <span className="rounded-[var(--radius-chip)] border border-[var(--border)] px-2 py-1">ISO 27001</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
