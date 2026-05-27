// file: src/components/landing/Faq.tsx
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { q: "How long does implementation take?", a: "Most teams are collecting evidence within a day. A first SOC 2 readiness assessment typically takes two to four weeks depending on how much tooling you already have integrated." },
  { q: "Can our external auditor access the workspace?", a: "Yes. Auditors get a scoped, read-only role with access to the audit, its evidence requests and findings — no access to unrelated program data." },
  { q: "How long is evidence retained?", a: "Evidence is retained for the life of your workspace, with a full version history. Enterprise plans can configure custom retention windows to match your data-retention policy." },
  { q: "Do you support SSO?", a: "SSO via SAML and OIDC is available on Scale and Enterprise, with Okta, Azure AD and Google Workspace supported out of the box. SCIM provisioning is available on Enterprise." },
  { q: "Is there an on-prem or private-cloud option?", a: "Enterprise customers can deploy into a dedicated single-tenant environment or their own private cloud, with the same product and update cadence as our multi-tenant offering." },
  { q: "Where is our data stored?", a: "Data is stored in the US by default, with EU residency available. Enterprise plans can pin processing to a specific region to meet GDPR and local requirements." },
  { q: "How does pricing work?", a: "Plans are billed monthly or annually based on the number of frameworks and evidence items, plus team seats. There are no per-auditor fees." },
  { q: "Can we migrate from a competitor?", a: "Yes. We import your existing controls, evidence and policies via CSV or API, and our team helps map them to HelixGRC's control library during onboarding." },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-subtle">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-4 py-4 text-left">
        <span className="text-[14px] font-medium text-primary">{q}</span>
        <ChevronDown className={`size-4 shrink-0 text-tertiary transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && <p className="pb-4 text-[13px] leading-relaxed text-secondary">{a}</p>}
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-center text-2xl font-semibold tracking-tight text-primary">Frequently asked questions</h2>
      <div className="mt-8">
        {FAQS.map((f) => <Item key={f.q} q={f.q} a={f.a} />)}
      </div>
    </section>
  );
}
