// file: src/components/landing/Hero.tsx
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { buttonStyles } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { FrameworkChip } from "@/components/grc/FrameworkChips";
import { controlStatusMeta } from "@/lib/status";
import type { ControlStatus, FrameworkKey } from "@/types/enums";

const SAMPLE: Array<{ code: string; name: string; status: ControlStatus; fw: FrameworkKey[] }> = [
  { code: "CTL-04019", name: "MFA enforced for admin access", status: "implemented", fw: ["soc2", "iso27001"] },
  { code: "CTL-04102", name: "Encryption at rest in production", status: "implemented", fw: ["soc2", "hipaa"] },
  { code: "CTL-04211", name: "Quarterly access reviews", status: "in_progress", fw: ["soc2"] },
  { code: "CTL-04330", name: "Vendor DPA on file", status: "needs_review", fw: ["gdpr"] },
  { code: "CTL-04415", name: "IR runbook tested", status: "failing", fw: ["soc2", "iso27001"] },
];

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
      <div>
        <p className="overline text-tertiary">Governance · Risk · Compliance</p>
        <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-primary sm:text-5xl">
          The control plane for your compliance program.
        </h1>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-secondary">
          Consolidate SOC 2, ISO 27001 and HIPAA into one workspace. HelixGRC maps a single set of controls to
          every framework, collects evidence continuously, and keeps your risk register honest — so audits stop
          being fire drills.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#book" className={buttonStyles("primary", "lg")}>Book a demo</a>
          <Link to="/app" className={buttonStyles("secondary", "lg")}>Open live demo <ArrowRight className="size-4" /></Link>
        </div>
        <p className="mt-3 text-[12px] text-tertiary">No credit card · explore the full product with seeded data.</p>
      </div>

      <div className="rounded-card border border-subtle bg-surface shadow-pop">
        <div className="flex items-center justify-between border-b border-subtle px-4 py-2.5">
          <span className="text-[13px] font-semibold text-primary">Controls</span>
          <span className="text-[11px] text-tertiary">5 of 130</span>
        </div>
        <table className="w-full text-[13px]">
          <tbody>
            {SAMPLE.map((c) => (
              <tr key={c.code} className="border-b border-subtle last:border-0">
                <td className="px-4 py-2.5 font-mono text-[11px] text-tertiary">{c.code}</td>
                <td className="px-2 py-2.5 text-primary">{c.name}</td>
                <td className="px-2 py-2.5"><span className="flex gap-1">{c.fw.map((f) => <FrameworkChip key={f} framework={f} />)}</span></td>
                <td className="px-4 py-2.5 text-right"><StatusBadge meta={controlStatusMeta(c.status)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
