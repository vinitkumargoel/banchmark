// file: src/pages/landing/LandingPricing.tsx
import { Check } from "lucide-react";
import { Button } from "../../components/ui/Button";

const tiers = [
  {
    name: "Growth",
    price: "$750",
    period: "/month",
    desc: "For startups building their first compliance program.",
    features: ["Up to 10 users", "3 frameworks", "50 controls", "Basic evidence collection", "Email support", "30-day retention"],
    cta: "Start free trial",
    popular: false,
  },
  {
    name: "Scale",
    price: "$1,500",
    period: "/month",
    desc: "For growing teams with multiple frameworks and audits.",
    features: ["Up to 25 users", "All frameworks", "Unlimited controls", "Automated evidence collection", "API access", "Priority support", "1-year retention", "SSO (SAML/OIDC)"],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large organizations with complex compliance needs.",
    features: ["Unlimited users", "Custom frameworks", "Dedicated instance", "On-prem deployment option", "Custom integrations", "Dedicated CSM", "Unlimited retention", "SLA guarantee", "Auditor access portal"],
    cta: "Contact sales",
    popular: false,
  },
];

export function LandingPricing() {
  return (
    <section id="pricing" className="py-16 px-4 bg-bg-surface-2">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[28px] font-bold text-text-primary text-center mb-3">Simple, transparent pricing</h2>
        <p className="text-center text-text-secondary text-[14px] mb-10 max-w-xl mx-auto">
          Start free. No credit card required. Upgrade when you're ready.
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {tiers.map((t) => (
            <div key={t.name} className={`relative p-6 rounded-[var(--radius-card)] border ${t.popular ? "border-border-strong bg-bg-surface shadow-sm" : "border-border-subtle bg-bg-surface"}`}>
              {t.popular && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-accent text-[var(--accent-fg)] text-[11px] font-medium rounded-full">
                  Most popular
                </span>
              )}
              <h3 className="text-[16px] font-semibold text-text-primary">{t.name}</h3>
              <div className="mt-2 mb-1">
                <span className="text-[32px] font-bold text-text-primary">{t.price}</span>
                {t.period && <span className="text-[14px] text-text-tertiary">{t.period}</span>}
              </div>
              <p className="text-[12px] text-text-secondary mb-4">{t.desc}</p>
              <Button size="md" variant={t.popular ? "primary" : "secondary"} className="w-full mb-4">{t.cta}</Button>
              <ul className="space-y-2">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[12px] text-text-secondary">
                    <Check className="h-3.5 w-3.5 text-[var(--success-fg)] mt-0.5 flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
