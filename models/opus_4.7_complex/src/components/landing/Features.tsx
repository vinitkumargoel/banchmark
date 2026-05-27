// file: src/components/landing/Features.tsx
import { Layers, ShieldCheck, Paperclip, TriangleAlert, Building2, ClipboardCheck, Siren, ScrollText, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";

const PROBLEMS = [
  { title: "Evidence chaos", body: "Screenshots live in someone's downloads folder and configs drift the day after you collect them. HelixGRC pulls evidence from source on a renewal cadence so it's always current at audit time." },
  { title: "Audit panic", body: "Every audit becomes a three-week scramble to find who owns what. With controls mapped once to every framework, you walk into fieldwork with the evidence already attached." },
  { title: "A risk register nobody updates", body: "Spreadsheets go stale the moment they're saved. A living register with owners, treatment plans and review dates keeps risk decisions defensible and current." },
];

const FEATURES: Array<{ icon: ComponentType<LucideProps>; title: string; value: string; bullets: string[] }> = [
  { icon: Layers, title: "Frameworks", value: "One control set, every framework.", bullets: ["SOC 2, ISO 27001, HIPAA, GDPR, PCI", "Cross-mapped requirements", "Per-framework readiness"] },
  { icon: ShieldCheck, title: "Controls", value: "A library that maps many-to-many.", bullets: ["Owner & review cadence", "Status by framework", "Inline evidence"] },
  { icon: Paperclip, title: "Evidence", value: "Continuous collection, never stale.", bullets: ["Renewal reminders", "Source integrations", "Expiry calendar"] },
  { icon: TriangleAlert, title: "Risks", value: "A register people actually use.", bullets: ["Likelihood × impact", "Treatment plans", "Heat-map view"] },
  { icon: Building2, title: "Vendors", value: "Third-party risk under control.", bullets: ["Tiering & spend", "Questionnaires", "Renewal tracking"] },
  { icon: ClipboardCheck, title: "Audits", value: "Run fieldwork without the scramble.", bullets: ["Evidence requests", "Findings tracking", "Assessor view"] },
  { icon: Siren, title: "Incidents", value: "Respond, resolve, learn.", bullets: ["Severity & SLAs", "Timelines", "Post-mortems"] },
  { icon: ScrollText, title: "Policies", value: "Versioned and attested.", bullets: ["Version diffs", "Approver tracking", "Attestation"] },
];

export function Features() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-2xl font-semibold tracking-tight text-primary">Problems we solve</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div key={p.title}>
              <p className="text-[15px] font-semibold text-primary">{p.title}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-2xl font-semibold tracking-tight text-primary">One platform for the whole program</h2>
        <p className="mt-1.5 text-[14px] text-secondary">Everything a security and compliance team touches, in a single system of record.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-card border border-subtle bg-surface p-4">
              <span className="grid size-9 place-items-center rounded-control bg-surface-2 text-secondary"><f.icon className="size-5" aria-hidden /></span>
              <p className="mt-3 text-[14px] font-semibold text-primary">{f.title}</p>
              <p className="mt-1 text-[13px] text-secondary">{f.value}</p>
              <ul className="mt-3 space-y-1 border-t border-subtle pt-3">
                {f.bullets.map((b) => <li key={b} className="text-[12px] text-tertiary">{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
