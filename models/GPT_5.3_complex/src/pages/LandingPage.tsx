import { Link } from "react-router-dom";
import { Badge, Button, Card } from "../components/ui";

const logos = ["Northbank", "Copperlane", "PioneerPay", "StrideOps", "Mariner", "Atlas Data", "Bridgeflow"];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <div className="text-lg font-semibold">HelixGRC</div>
        <nav className="hidden gap-6 text-sm text-[var(--text-secondary)] md:flex">
          {["Platform", "Frameworks", "Customers", "Pricing", "Docs"].map((item) => (
            <a key={item} href="#">{item}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost">Sign in</Button>
          <Button>Book a demo</Button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-16 px-4 pb-16">
        <section className="grid gap-8 pt-6 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-semibold">The control plane for your compliance program.</h1>
            <p className="mt-4 text-lg text-[var(--text-secondary)]">
              Consolidate SOC 2, ISO 27001, and HIPAA into one workspace with continuous evidence collection and live risk tracking.
            </p>
            <div className="mt-6 flex gap-2">
              <Button>Book a demo</Button>
              <Link to="/app">
                <Button variant="secondary">Open live demo</Button>
              </Link>
            </div>
          </div>
          <Card>
            <h2 className="mb-2 text-sm font-semibold">Controls</h2>
            <table className="w-full text-sm">
              <tbody>
                {["Access Review", "MFA Enforcement", "Incident Drill", "Vendor Due Diligence", "Log Retention"].map((item, index) => (
                  <tr key={item} className="border-b border-[var(--border-subtle)]">
                    <td className="py-2">{item}</td>
                    <td className="py-2">
                      <Badge tone={index % 3 === 0 ? "warning" : "success"}>{index % 3 === 0 ? "Needs review" : "Implemented"}</Badge>
                    </td>
                    <td className="py-2 text-xs text-[var(--text-secondary)]">{index % 2 ? "SOC2 · HIPAA" : "SOC2 · ISO"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
        <section className="grid grid-cols-2 gap-3 md:grid-cols-7">
          {logos.map((logo) => (
            <div key={logo} className="rounded-[6px] border border-[var(--border)] p-2 text-center text-sm">{logo}</div>
          ))}
        </section>
        <section className="grid gap-3 md:grid-cols-3">
          {[
            ["Evidence chaos", "Replace screenshot hunting with mapped and renewable evidence linked to controls."],
            ["Audit panic", "Give auditors scoped access and timeline context without inbox threads."],
            ["Stale risk register", "Keep risks live with ownership, treatment status, and linked control impact."]
          ].map(([title, body]) => (
            <Card key={title}>
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{body}</p>
            </Card>
          ))}
        </section>
        <section className="grid gap-3 md:grid-cols-4">
          {["Frameworks", "Controls", "Evidence", "Risks", "Vendors", "Audits", "Incidents", "Policies"].map((item) => (
            <Card key={item}>
              <h3 className="font-semibold">{item}</h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">Operational view for {item.toLowerCase()} with audit-ready history.</p>
              <ul className="mt-2 list-disc pl-4 text-xs text-[var(--text-secondary)]">
                <li>Owner workflow</li>
                <li>Status lifecycle</li>
                <li>Cross-linking</li>
              </ul>
            </Card>
          ))}
        </section>
      </main>
      <footer className="border-t border-[var(--border-subtle)] py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 text-sm md:grid-cols-4">
          <div>
            <div className="font-semibold">HelixGRC</div>
            <div className="mt-2 text-xs text-[var(--text-secondary)]">SOC 2 · ISO 27001</div>
          </div>
          <div>Platform</div>
          <div>Company</div>
          <div>Resources</div>
        </div>
      </footer>
    </div>
  );
}
