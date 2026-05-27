// file: src/pages/landing/LandingFaq.tsx
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does implementation take?",
    a: "Most teams are up and running within 2 weeks. The initial setup involves connecting your identity provider, mapping your first framework (we provide templates for SOC 2, ISO 27001, HIPAA, GDPR, and PCI-DSS), and installing our evidence collectors. Our onboarding team provides 4 hours of guided setup included with every plan.",
  },
  {
    q: "Can our external auditor access the platform?",
    a: "Yes. You can provision read-only auditor accounts at no extra cost. Auditors see exactly what they need — controls, evidence, and test results — without access to internal comments, risk assessments, or administrative settings. Most audit firms are already familiar with HelixGRC and accept evidence exported directly from the platform.",
  },
  {
    q: "How long do you retain evidence?",
    a: "Growth plans include 30-day evidence retention. Scale plans include 1-year retention. Enterprise plans offer unlimited retention with configurable policies. All plans include the ability to export evidence to your own storage (S3, GCS, Azure Blob) for long-term archival compliance.",
  },
  {
    q: "Do you support SSO?",
    a: "SAML 2.0 and OpenID Connect (OIDC) are available on Scale and Enterprise plans. We integrate with Okta, Azure AD, Google Workspace, and any SAML/OIDC-compliant identity provider. Growth plans use email/password authentication with MFA via TOTP.",
  },
  {
    q: "Can HelixGRC run on-premises?",
    a: "Enterprise plans include an on-premises deployment option. We provide a Kubernetes Helm chart that runs in your infrastructure — AWS, GCP, Azure, or bare metal. On-prem deployments receive the same updates as our cloud offering, typically within a 48-hour window.",
  },
  {
    q: "Where is our data stored?",
    a: "By default, data is stored in AWS us-east-1. Scale and Enterprise plans can choose from additional regions (eu-west-1, ap-southeast-1). Enterprise on-prem deployments give you full control over data residency. All data is encrypted at rest (AES-256) and in transit (TLS 1.3).",
  },
  {
    q: "What's your pricing model?",
    a: "We charge a flat monthly fee based on your plan tier, not per user and not per control. Growth is $750/month, Scale is $1,500/month, and Enterprise is custom-priced. All plans include unlimited controls and frameworks. No hidden fees for auditor access, API usage, or integrations.",
  },
  {
    q: "We're currently using Vanta/Drata/Secureframe. How hard is migration?",
    a: "We provide migration tooling for all major GRC platforms. The typical migration takes 2-3 days: we import your control library, evidence history, risk register, and policy documents. Our team handles the mapping between frameworks. Most customers run both systems in parallel for one audit cycle, then cut over completely.",
  },
];

export function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-[28px] font-bold text-text-primary text-center mb-3">Frequently asked questions</h2>
        <p className="text-center text-text-secondary text-[14px] mb-10">
          Everything you need to know about HelixGRC.
        </p>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-[var(--radius-card)] border border-border-subtle overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-bg-surface-2 transition-colors"
              >
                <span className="text-[14px] font-medium text-text-primary pr-4">{faq.q}</span>
                <ChevronDown className={`h-4 w-4 text-text-tertiary flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              {openIndex === i && (
                <div className="px-4 pb-4 text-[13px] text-text-secondary leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
