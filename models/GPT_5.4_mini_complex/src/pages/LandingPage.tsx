import { ArrowRight, BookOpen, CheckCircle2, Database, Fingerprint, Layers3, Shield, ShieldCheck, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Button, Card } from "@/components/ui";
import { FrameworkChip, ControlStatusBadge } from "@/components/grc";
import { dataset } from "@/data";

const logos = ["Northstar", "Aster Pay", "RelayGrid", "Cinder Health", "Foundry", "Kepler Cloud", "StrataOps"];

export function LandingPage(): JSX.Element {
  const controls = Object.values(dataset.controls).slice(0, 5);
  return <div className="space-y-10 py-4">
    <nav className="flex items-center justify-between rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
      <div className="text-lg font-semibold tracking-tight">HelixGRC</div>
      <div className="hidden items-center gap-6 text-sm text-[var(--text-secondary)] md:flex">
        {["Platform", "Frameworks", "Customers", "Pricing", "Docs"].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
      </div>
      <div className="flex items-center gap-2"><Button tone="ghost" size="sm">Sign in</Button><Button size="sm">Book a demo</Button></div>
    </nav>
    <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <div className="space-y-5">
        <Badge tone="neutral">Compliance operations for security teams</Badge>
        <h1 className="max-w-2xl text-5xl font-semibold tracking-tight">The control plane for your compliance program.</h1>
        <p className="max-w-xl text-base leading-7 text-[var(--text-secondary)]">Consolidate SOC 2, ISO 27001, and HIPAA into one workspace with continuous evidence collection, auditable workflows, and a control library that stays current while the team moves.</p>
        <div className="flex flex-wrap gap-3"><Button>Book a demo</Button><Link to="/app" className="inline-flex h-9 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--bg-surface-2)] px-4 text-sm font-medium text-[var(--text-primary)]">Open live demo</Link></div>
      </div>
      <Card className="p-[var(--card-pad)]">
        <div className="mb-3 flex items-center justify-between"><div className="text-sm font-medium">Controls</div><Badge tone="info">Live snapshot</Badge></div>
        <table className="w-full text-left text-sm"><thead><tr className="text-[var(--text-secondary)]"><th className="py-2">ID</th><th>Name</th><th>Status</th><th>Framework</th></tr></thead><tbody>{controls.map((control) => <tr key={control.id} className="border-t border-[var(--border-subtle)]"><td className="py-2 font-mono text-xs">{control.id}</td><td>{control.name}</td><td><ControlStatusBadge status={control.status} /></td><td><FrameworkChip keyName={control.frameworkRequirements[0]!.frameworkKey} /></td></tr>)}</tbody></table>
      </Card>
    </section>
    <section className="grid gap-3 md:grid-cols-7">{logos.map((logo) => <Card key={logo} className="flex items-center justify-center px-4 py-5 text-sm font-medium text-[var(--text-secondary)]">{logo}</Card>)}</section>
    <section className="grid gap-4 md:grid-cols-3">{[
      ["Evidence chaos", "Evidence lives across screenshots, exports, tickets, and chat threads. HelixGRC gives each item an owner, a status, and a next due date so auditors can trace the work without chasing people."],
      ["Audit panic", "Audit prep should not mean last-minute spreadsheet archaeology. We keep findings, requested evidence, and remediation milestones tied to the exact control and owner."],
      ["Risk register drift", "Risk reviews collapse when owners do not see the treatment plan in the same place they update controls. Here, the register stays linked to controls, vendors, and the actual follow-up actions."],
    ].map(([title, body]) => <Card key={title} className="space-y-3 p-[var(--card-pad)]"><div className="text-sm font-semibold">{title}</div><p className="text-sm leading-6 text-[var(--text-secondary)]">{body}</p></Card>)}</section>
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{[
      { title: "Frameworks", icon: Shield, body: ["SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS"] },
      { title: "Controls", icon: CheckCircle2, body: ["Control library", "Ownership", "Review cadence"] },
      { title: "Evidence", icon: Database, body: ["Collectors", "Retention", "Expiry alerts"] },
      { title: "Risks", icon: TriangleAlert, body: ["Heat map", "Treatment plans", "Review workflow"] },
      { title: "Vendors", icon: Fingerprint, body: ["Tiering", "Questionnaires", "Renewals"] },
      { title: "Audits", icon: BookOpen, body: ["Findings", "Requests", "Milestones"] },
      { title: "Incidents", icon: Layers3, body: ["Timeline", "Post-mortem", "State machine"] },
      { title: "Policies", icon: ShieldCheck, body: ["Versions", "Approvals", "Attestations"] },
    ].map(({ title, icon: Icon, body }) => <Card key={title} className="space-y-3 p-[var(--card-pad)]"><Icon className="h-5 w-5" /><div className="text-sm font-semibold">{title}</div><ul className="space-y-1 text-sm text-[var(--text-secondary)]">{body.map((item) => <li key={item}>• {item}</li>)}</ul></Card>)}</section>
    <section className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
      <Card className="p-[var(--card-pad)]">
        <div className="mb-3 text-sm font-semibold">Continuous evidence</div>
        <div className="grid gap-4 md:grid-cols-3">{["Source", "Collector", "Control"].map((step, index) => <div key={step} className="relative rounded-[var(--radius-card)] border border-[var(--border-subtle)] p-4"><div className="text-xs uppercase tracking-[0.06em] text-[var(--text-secondary)]">{step}</div><div className="mt-2 text-sm">{["AWS Config", "Helix Collector", "Access Review Control"][index]}</div>{index < 2 ? <div className="absolute right-[-16px] top-1/2 hidden h-px w-8 bg-[var(--border-strong)] md:block" /> : null}</div>)}</div>
      </Card>
      <div className="space-y-3"><div className="flex flex-wrap gap-2">{["SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS", "CSA STAR"].map((item) => <Badge key={item} tone="neutral">{item}</Badge>)}</div><Card className="p-[var(--card-pad)]"><p className="text-sm leading-6 text-[var(--text-secondary)]">“HelixGRC reduced our audit prep from a week of Slack archaeology to a morning of review. The control owners finally work in the same system the auditors use.”</p><div className="mt-3 text-sm font-medium">Maya Desai, Head of Security at Northwind Ledger</div></Card></div>
    </section>
    <section id="pricing" className="grid gap-4 md:grid-cols-3">{[
      { name: "Growth", features: ["Core frameworks", "Evidence collection", "5 seats"], popular: false },
      { name: "Scale", features: ["Unlimited controls", "Command palette", "Audit workspace"], popular: true },
      { name: "Enterprise", features: ["SSO and SCIM", "Data residency", "Dedicated onboarding"] , popular: false },
    ].map((tier) => <Card key={tier.name} className="p-[var(--card-pad)]"><div className="flex items-center justify-between"><div className="text-lg font-semibold">{tier.name}</div>{tier.popular ? <Badge tone="info">Most popular</Badge> : null}</div><div className="my-3 text-3xl font-semibold">$ {tier.name === "Growth" ? "49" : tier.name === "Scale" ? "129" : "Custom"}</div><ul className="space-y-2 text-sm text-[var(--text-secondary)]">{tier.features.map((feature) => <li key={feature}>• {feature}</li>)}</ul></Card>)}</section>
    <section className="space-y-2">{[
      ["How long does implementation take?", "Most teams are live in two to four weeks. We start with frameworks and control ownership, then connect evidence sources and audit workflows in the same workspace."],
      ["Can auditors get access?", "Yes. Audit users can be limited to read-only access in the audit workspace with requested evidence and milestone tracking only."],
      ["How long is evidence retained?", "Evidence retention is configurable by framework and vendor. The default keeps historical copies for at least one audit cycle plus the current cycle."],
      ["Does HelixGRC support SSO?", "Yes. SAML SSO and SCIM are available on Scale and Enterprise plans."],
      ["Can this run on-prem?", "Enterprise deployments can run in dedicated infrastructure with narrower data residency boundaries."],
      ["Where is data stored?", "Default hosting is in the United States with optional regional segregation on Enterprise."],
      ["How is pricing modeled?", "Pricing is seat-based with usage components for evidence volume and enterprise workflows."],
      ["How do you migrate from competitors?", "We import controls, evidence metadata, and policies from common compliance tools via CSV and guided API sync."],
    ].map(([question, answer]) => <details key={question} className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"><summary className="cursor-pointer list-none text-sm font-medium">{question}</summary><p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{answer}</p></details>)}</section>
    <footer className="grid gap-6 border-t border-[var(--border-subtle)] pt-6 md:grid-cols-4"><div><div className="text-lg font-semibold">HelixGRC</div><div className="mt-2 text-sm text-[var(--text-secondary)]">Compliance operations for modern security teams.</div></div>{["Platform", "Company", "Resources", "Legal"].map((column) => <div key={column}><div className="mb-2 text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">{column}</div><div className="space-y-2 text-sm text-[var(--text-secondary)]">{["Overview", "Workspaces", "Docs", "Privacy"].map((item) => <div key={item}>{item}</div>)}</div></div>)}</footer>
  </div>;
}
