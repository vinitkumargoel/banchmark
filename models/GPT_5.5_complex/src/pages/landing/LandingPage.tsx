import { Link } from "react-router-dom";
import { Building2, ClipboardCheck, FileText, ShieldCheck, Siren, TriangleAlert, Users, Workflow } from "lucide-react";
import { Badge, Button, Card } from "../../components/ui";
import { ControlStatusBadge } from "../../components/grc/StatusPills";

const controls = ["Access reviews", "Encryption keys", "Vendor due diligence", "Incident response", "Logging coverage"];
const features = [
  ["Frameworks", ShieldCheck], ["Controls", Workflow], ["Evidence", ClipboardCheck], ["Risks", TriangleAlert],
  ["Vendors", Building2], ["Audits", FileText], ["Incidents", Siren], ["Policies", Users],
] as const;

export default function LandingPage() {
  return (
    <main className="bg-[var(--bg-app)]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <strong>HelixGRC</strong>
        <div className="hidden gap-5 text-sm text-[var(--text-secondary)] md:flex"><a>Platform</a><a>Frameworks</a><a>Customers</a><a>Pricing</a><a>Docs</a></div>
        <div className="flex gap-2"><Button variant="ghost">Sign in</Button><Button>Book a demo</Button></div>
      </nav>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-10 md:grid-cols-[1fr_520px]">
        <div className="grid content-center gap-5">
          <h1 className="text-5xl font-semibold leading-tight">The control plane for your compliance program.</h1>
          <p className="max-w-xl text-lg text-[var(--text-secondary)]">Consolidate SOC 2, ISO 27001, and HIPAA in one workspace with continuous evidence collection, control ownership, and audit-ready history.</p>
          <div className="flex gap-2"><Button variant="primary">Book a demo</Button><Link to="/app"><Button variant="secondary">Open live demo</Button></Link></div>
        </div>
        <Card className="overflow-hidden">
          <div className="mb-3 flex items-center justify-between"><strong>Controls</strong><Badge tone="success">Live</Badge></div>
          <div className="grid gap-1">
            {controls.map((name, index) => <div key={name} className="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-[var(--border-subtle)] py-2 text-sm last:border-0"><span>{name}</span><ControlStatusBadge status={index === 3 ? "needs_review" : "implemented"} /><Badge>{index % 2 ? "ISO" : "SOC 2"}</Badge></div>)}
          </div>
        </Card>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-2 gap-3 text-center text-sm font-semibold text-[var(--text-secondary)] md:grid-cols-7">{["Northbank", "Meterlane", "TandemPay", "Quorum", "LedgerGrid", "Brightline", "OrbitOps"].map((logo) => <div key={logo} className="rounded border border-[var(--border-subtle)] py-3">{logo}</div>)}</div>
      </section>
      <Section title="Problems We Solve" items={["Evidence chaos|Evidence requests stay connected to owners, controls, and renewal windows. Teams see what is stale before auditors ask.", "Audit panic|External requests, findings, and management responses live beside the controls they test. No spreadsheet war room is needed.", "Risk register nobody updates|Risks share owners, due dates, and mitigating controls with daily task workflows. Treatment changes become activity history."]} />
      <section className="mx-auto grid max-w-6xl gap-3 px-4 py-8 md:grid-cols-4">
        {features.map(([name, Icon]) => <Card key={name}><Icon size={18} /><h3 className="mt-2 font-semibold">{name}</h3><p className="text-sm text-[var(--text-secondary)]">Operate {name.toLowerCase()} with mapped owners.</p><ul className="mt-2 list-disc pl-4 text-sm text-[var(--text-secondary)]"><li>Owner workflow</li><li>Activity trail</li><li>Audit exports</li></ul></Card>)}
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-8 md:grid-cols-3"><Card>Source</Card><Card>Collector</Card><Card>Control</Card></section>
      <section className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-4">{["SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS", "CSA STAR"].map((item) => <Badge key={item}>{item}</Badge>)}</section>
      <section className="mx-auto max-w-6xl px-4 py-8"><Card><blockquote className="text-xl">"HelixGRC gave our audit owners one reliable operating rhythm across SOC 2 and ISO 27001."</blockquote><p className="mt-2 text-sm text-[var(--text-secondary)]">Maren Osei, Head of Security at Northbank Payments</p></Card></section>
      <section className="mx-auto grid max-w-6xl gap-3 px-4 py-8 md:grid-cols-3">{["Growth", "Scale", "Enterprise"].map((tier) => <Card key={tier} className={tier === "Scale" ? "border-[var(--accent)]" : ""}><div className="flex justify-between"><h3 className="font-semibold">{tier}</h3>{tier === "Scale" ? <Badge tone="info">Most popular</Badge> : null}</div><ul className="mt-3 grid gap-2 text-sm text-[var(--text-secondary)]"><li>Framework workspace</li><li>Evidence automation</li><li>Auditor access</li><li>SSO and retention controls</li></ul></Card>)}</section>
      <FAQ />
      <footer className="mx-auto grid max-w-6xl gap-4 border-t border-[var(--border-subtle)] px-4 py-8 md:grid-cols-5"><strong>HelixGRC</strong>{["Platform", "Company", "Resources", "Security"].map((head) => <div key={head}><h4 className="font-semibold">{head}</h4><p className="mt-2 text-sm text-[var(--text-secondary)]">Controls · Evidence · Audits</p></div>)}</footer>
    </main>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return <section className="mx-auto max-w-6xl px-4 py-8"><h2 className="section-title mb-3">{title}</h2><div className="grid gap-3 md:grid-cols-3">{items.map((item) => { const parts = item.split("|"); const head = parts[0] ?? item; const body = parts[1] ?? ""; return <Card key={head}><h3 className="font-semibold">{head}</h3><p className="mt-2 text-sm text-[var(--text-secondary)]">{body}</p></Card>; })}</div></section>;
}

function FAQ() {
  const qs = ["Implementation time", "Auditor access", "Evidence retention", "SSO", "On-prem", "Data residency", "Pricing model", "Migration from competitors"];
  return <section className="mx-auto max-w-6xl px-4 py-8"><h2 className="section-title mb-3">FAQ</h2><div className="grid gap-2">{qs.map((q) => <details key={q} className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"><summary className="font-medium">{q}</summary><p className="mt-2 text-sm text-[var(--text-secondary)]">HelixGRC supports this with scoped configuration, retained audit trails, and role-based workflows tailored to regulated B2B SaaS teams.</p></details>)}</div></section>;
}
