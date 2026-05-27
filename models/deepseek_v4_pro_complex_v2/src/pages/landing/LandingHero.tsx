// file: src/pages/landing/LandingHero.tsx
import { useNavigate } from "react-router-dom";
import { ArrowRight, Shield, Check } from "lucide-react";
import { Button } from "../../components/ui/Button";

const demoControls = [
  { id: "CTL-0042", name: "Access Control Review", status: "Implemented", fws: ["SOC 2", "ISO 27001"] },
  { id: "CTL-0087", name: "Encryption at Rest", status: "Implemented", fws: ["SOC 2", "HIPAA"] },
  { id: "CTL-0123", name: "Vendor Risk Assessment", status: "In Progress", fws: ["SOC 2", "GDPR"] },
  { id: "CTL-0156", name: "Incident Response Plan", status: "Needs Review", fws: ["ISO 27001", "PCI-DSS"] },
  { id: "CTL-0199", name: "Data Retention Policy", status: "Failing", fws: ["GDPR", "HIPAA"] },
];

const statusStyle: Record<string, string> = {
  Implemented: "bg-[var(--success-bg)] text-[var(--success-fg)]",
  "In Progress": "bg-[var(--info-bg)] text-[var(--info-fg)]",
  "Needs Review": "bg-[var(--warning-bg)] text-[var(--warning-fg)]",
  Failing: "bg-[var(--danger-bg)] text-[var(--danger-fg)]",
};

export function LandingHero() {
  const navigate = useNavigate();

  return (
    <section className="pt-28 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-[40px] sm:text-[48px] font-bold text-text-primary leading-[1.1] tracking-tight mb-4">
              The control plane for your compliance program.
            </h1>
            <p className="text-[16px] text-text-secondary mb-6 max-w-lg leading-relaxed">
              Consolidate SOC&nbsp;2, ISO&nbsp;27001, HIPAA, GDPR, and PCI-DSS into a single platform.
              Automate evidence collection, track risks, and stay audit-ready every day.
            </p>
            <div className="flex items-center gap-3">
              <Button size="md">Book a demo</Button>
              <Button size="md" variant="secondary" onClick={() => navigate("/app")}>
                Open live demo <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <div className="flex items-center gap-4 mt-6 text-[12px] text-text-tertiary">
              <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-[var(--success-fg)]" /> No credit card</span>
              <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-[var(--success-fg)]" /> Free 14-day trial</span>
              <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-[var(--success-fg)]" /> SOC 2 Type II</span>
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] border border-border bg-bg-surface shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border-subtle bg-bg-surface-2">
              <Shield className="h-4 w-4 text-accent" />
              <span className="text-[13px] font-medium text-text-primary">Controls Dashboard</span>
              <span className="ml-auto text-[11px] text-text-tertiary">Live preview</span>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className="px-3 py-2 text-left text-[10px] font-medium uppercase tracking-[0.06em] text-text-tertiary">ID</th>
                  <th className="px-3 py-2 text-left text-[10px] font-medium uppercase tracking-[0.06em] text-text-tertiary">Control</th>
                  <th className="px-3 py-2 text-left text-[10px] font-medium uppercase tracking-[0.06em] text-text-tertiary">Status</th>
                  <th className="px-3 py-2 text-left text-[10px] font-medium uppercase tracking-[0.06em] text-text-tertiary">Frameworks</th>
                </tr>
              </thead>
              <tbody>
                {demoControls.map((c) => (
                  <tr key={c.id} className="border-b border-border-subtle last:border-0 hover:bg-bg-surface-2 transition-colors">
                    <td className="px-3 py-2 text-[11px] text-text-secondary mono">{c.id}</td>
                    <td className="px-3 py-2 text-[12px] text-text-primary font-medium">{c.name}</td>
                    <td className="px-3 py-2">
                      <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-medium ${statusStyle[c.status] ?? ""}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        {c.fws.map((fw) => (
                          <span key={fw} className="inline-block px-1 py-0.5 rounded-[var(--radius-chip)] bg-bg-surface-2 border border-border-subtle text-[9px] text-text-tertiary">{fw}</span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
