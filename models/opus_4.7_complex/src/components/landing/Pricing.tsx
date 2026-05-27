// file: src/components/landing/Pricing.tsx
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

const TIERS = [
  { name: "Growth", price: "$1,200", unit: "/mo", blurb: "For teams pursuing their first SOC 2.", popular: false, features: ["1 framework", "Up to 5,000 evidence items", "Controls library & risk register", "Email support", "10 team seats"] },
  { name: "Scale", price: "$3,500", unit: "/mo", blurb: "For multi-framework programs at scale.", popular: true, features: ["Unlimited frameworks", "Up to 15,000 evidence items", "Vendor risk & audits", "SSO & SAML", "25 team seats", "Priority support"] },
  { name: "Enterprise", price: "Custom", unit: "", blurb: "For complex, regulated organizations.", popular: false, features: ["Unlimited everything", "On-prem / private cloud", "Custom integrations", "Data residency controls", "Dedicated CSM", "99.9% uptime SLA"] },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center text-2xl font-semibold tracking-tight text-primary">Pricing that scales with your program</h2>
      <p className="mt-1.5 text-center text-[14px] text-secondary">Every plan includes the full controls library and risk register.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {TIERS.map((t) => (
          <div key={t.name} className={cn("relative flex flex-col rounded-card border bg-surface p-6", t.popular ? "border-strong shadow-pop" : "border-subtle")}>
            {t.popular && <span className="absolute -top-2.5 left-6 rounded-chip bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-fg">Most popular</span>}
            <p className="text-[15px] font-semibold text-primary">{t.name}</p>
            <p className="mt-1 text-[13px] text-secondary">{t.blurb}</p>
            <p className="mt-4"><span className="text-3xl font-semibold tracking-tight text-primary">{t.price}</span><span className="text-[13px] text-tertiary">{t.unit}</span></p>
            <a href="#book" className={cn("mt-5 inline-flex h-9 items-center justify-center rounded-control text-[13px] font-medium", t.popular ? "bg-accent text-accent-fg hover:bg-accent-hover" : "border border-default bg-surface text-primary hover:bg-surface-2")}>
              {t.name === "Enterprise" ? "Contact sales" : "Start with " + t.name}
            </a>
            <ul className="mt-6 space-y-2 border-t border-subtle pt-5">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[13px] text-secondary"><Check className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden /> {f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
