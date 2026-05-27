// file: src/components/landing/Showcase.tsx
import { ArrowRight, ShieldCheck, Quote } from "lucide-react";

const LOGOS = ["Northwind", "Cobalt Pay", "Vertex Health", "Atlas Data", "Foundry", "Beacon Labs", "Lumen"];
const BADGES = ["SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS", "CSA STAR"];
const FLOW = [
  { label: "Source", items: ["AWS Config", "Okta", "GitHub", "Datadog"] },
  { label: "Collector", items: ["Scheduled pulls", "Normalize", "De-dupe"] },
  { label: "Control", items: ["CTL-04019", "Mapped & current", "Audit-ready"] },
];

export function Showcase() {
  return (
    <>
      <section id="customers" className="border-y border-subtle bg-surface-2/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-8">
          <span className="overline text-tertiary">Trusted by security teams at</span>
          {LOGOS.map((l) => <span key={l} className="text-[15px] font-semibold tracking-tight text-tertiary">{l}</span>)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-primary">Continuous evidence, end to end</h2>
        <p className="mt-1.5 text-[14px] text-secondary">Evidence flows from source systems through the collector and onto the controls it satisfies.</p>
        <div className="mt-8 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
          {FLOW.map((node, i) => (
            <div key={node.label} className="flex flex-1 items-center gap-3">
              <div className="flex-1 rounded-card border border-subtle bg-surface p-4">
                <p className="overline text-tertiary">{node.label}</p>
                <ul className="mt-2 space-y-1">{node.items.map((it) => <li key={it} className="text-[13px] text-secondary">{it}</li>)}</ul>
              </div>
              {i < FLOW.length - 1 && <ArrowRight className="mx-auto size-5 shrink-0 rotate-90 text-strong md:rotate-0" aria-hidden />}
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-2.5">
          {BADGES.map((b) => (
            <span key={b} className="inline-flex items-center gap-1.5 rounded-control border border-default bg-surface px-3 py-1.5 text-[13px] font-medium text-secondary">
              <ShieldCheck className="size-3.5 text-tertiary" aria-hidden /> {b}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-8">
        <figure className="rounded-card border border-subtle bg-surface p-8">
          <Quote className="size-6 text-tertiary" aria-hidden />
          <blockquote className="mt-3 text-xl font-medium leading-relaxed tracking-tight text-primary">
            “We cut SOC 2 prep from six weeks to four days. Mapping controls once and letting evidence renew itself
            changed how my team spends its time — we do security now, not screenshots.”
          </blockquote>
          <figcaption className="mt-4 text-[13px] text-secondary">Priya Raman · Head of Security, Cobalt Pay</figcaption>
        </figure>
      </section>
    </>
  );
}
