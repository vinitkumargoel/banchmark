import { useNavigate } from "react-router-dom";
import { Shield, CheckCircle, BarChart3, Users, ArrowRight, Lock, FileText, ClipboardList } from "lucide-react";
import { Button } from "../../components/ui/Button";

const FEATURES = [
  { icon: Shield, title: "Controls Management", description: "Map 120+ controls across SOC 2, ISO 27001, HIPAA, GDPR, and PCI DSS. Track implementation, assign owners, and collect evidence." },
  { icon: BarChart3, title: "Risk Register", description: "Quantify risks using likelihood × impact scoring. Visualize exposure with an interactive heat map. Track treatment plans to completion." },
  { icon: ClipboardList, title: "Audit Management", description: "Manage audit evidence requests with a Kanban board. Track findings and remediation through the full audit lifecycle." },
  { icon: FileText, title: "Policy Library", description: "Maintain a versioned policy library with approval workflows. Compare policy versions and track review schedules." },
  { icon: Lock, title: "Incident Tracking", description: "Log and manage security incidents from detection through closure. Maintain a timeline and link to affected controls." },
  { icon: Users, title: "Vendor Risk", description: "Track third-party risk with questionnaire completion rates, contract expiry alerts, and tier-based prioritization." },
];

const PRICING = [
  {
    name: "Starter",
    price: "$99",
    period: "/month",
    description: "For small teams getting started with GRC",
    features: ["Up to 5 users", "2 frameworks", "500 controls", "Basic reporting", "Email support"],
    cta: "Start free trial",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$299",
    period: "/month",
    description: "For growing compliance programs",
    features: ["Up to 25 users", "All frameworks", "Unlimited controls", "Advanced reporting", "Audit management", "Priority support"],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with complex needs",
    features: ["Unlimited users", "Custom frameworks", "SSO/SAML", "Dedicated CSM", "SLA guarantee", "On-premise option"],
    cta: "Contact sales",
    highlight: false,
  },
];

const FAQS = [
  { q: "Which compliance frameworks does HelixGRC support?", a: "HelixGRC supports SOC 2 (Type I and II), ISO 27001:2022, HIPAA Security Rule, GDPR, and PCI DSS v4.0. We're actively adding NIST CSF 2.0 and FedRAMP." },
  { q: "How long does onboarding take?", a: "Most teams are up and running within a week. We provide guided onboarding, pre-mapped controls, and templates for all major frameworks. Our implementation team handles data migration if needed." },
  { q: "Is my data secure?", a: "Yes. HelixGRC is SOC 2 Type II certified, uses AES-256 encryption at rest and TLS 1.3 in transit, and undergoes annual penetration testing. Data is stored in US-East-1 by default with options for EU residency." },
  { q: "Can I import existing controls from spreadsheets?", a: "Yes. We provide CSV import templates for controls, risks, evidence, and vendors. Our team can also assist with bulk imports from existing GRC tools." },
  { q: "Does HelixGRC integrate with our existing tools?", a: "HelixGRC integrates with Jira, Slack, GitHub, Okta, AWS Security Hub, and more. Our API enables custom integrations with your security stack." },
];

const CONTROL_PREVIEW = [
  { id: "CTL-04001", name: "Multi-Factor Authentication", status: "implemented", framework: "SOC 2" },
  { id: "CTL-04002", name: "Role-Based Access Control", status: "implemented", framework: "ISO 27001" },
  { id: "CTL-04004", name: "Vulnerability Management", status: "in_progress", framework: "SOC 2" },
  { id: "CTL-04006", name: "Incident Response Plan", status: "needs_review", framework: "HIPAA" },
  { id: "CTL-04012", name: "SIEM / Log Monitoring", status: "implemented", framework: "SOC 2" },
];

const STATUS_COLORS: Record<string, string> = {
  implemented: "bg-[var(--success-fg)]",
  in_progress: "bg-[var(--accent)]",
  needs_review: "bg-[var(--warning-fg)]",
  failing: "bg-[var(--danger-fg)]",
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      {/* Header */}
      <header className="border-b border-[var(--border-subtle)] px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <Shield size={20} className="text-[var(--accent)]" />
          <span className="font-bold text-base">HelixGRC</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-[var(--text-secondary)]">
          <a href="#features" className="hover:text-[var(--text-primary)] transition-colors">Features</a>
          <a href="#pricing" className="hover:text-[var(--text-primary)] transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-[var(--text-primary)] transition-colors">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate("/app/overview")}>Sign in</Button>
          <Button size="sm" onClick={() => navigate("/app/overview")}>Get started</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-xs text-[var(--text-secondary)] mb-6">
          <CheckCircle size={12} className="text-[var(--success-fg)]" />
          SOC 2 Type II Certified · ISO 27001 Certified
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4 leading-tight">
          GRC that keeps up<br />with your security program
        </h1>
        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-8">
          HelixGRC unifies controls, risks, evidence, audits, and policies in one purpose-built platform. Built for security teams, not compliance consultants.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button onClick={() => navigate("/app/overview")}>
            Open demo app
            <ArrowRight size={14} />
          </Button>
          <Button variant="secondary" onClick={() => navigate("/app/overview")}>
            View docs
          </Button>
        </div>
      </section>

      {/* Controls preview */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[var(--danger-fg)]" />
            <div className="w-3 h-3 rounded-full bg-[var(--warning-fg)]" />
            <div className="w-3 h-3 rounded-full bg-[var(--success-fg)]" />
            <span className="text-xs text-[var(--text-tertiary)] ml-2">Controls — HelixGRC</span>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)]">
                <th className="text-left px-4 py-2 text-xs font-medium text-[var(--text-tertiary)]">ID</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-[var(--text-tertiary)]">Control</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-[var(--text-tertiary)]">Framework</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-[var(--text-tertiary)]">Status</th>
              </tr>
            </thead>
            <tbody>
              {CONTROL_PREVIEW.map((c) => (
                <tr key={c.id} className="border-b border-[var(--border-subtle)] last:border-0">
                  <td className="px-4 py-2.5">
                    <span className="font-mono text-xs text-[var(--text-tertiary)]">{c.id}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="font-medium text-[var(--text-primary)]">{c.name}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-xs text-[var(--text-secondary)]">{c.framework}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${STATUS_COLORS[c.status] ?? "bg-[var(--border-strong)]"}`} />
                      <span className="text-xs text-[var(--text-secondary)] capitalize">{c.status.replace("_", " ")}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] text-center mb-2">Everything your GRC program needs</h2>
        <p className="text-sm text-[var(--text-secondary)] text-center mb-10">Purpose-built for security and compliance teams. No spreadsheets, no workarounds.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-5">
                <div className="w-8 h-8 rounded-[6px] bg-[var(--accent)]/10 flex items-center justify-center mb-3">
                  <Icon size={16} className="text-[var(--accent)]" />
                </div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">{f.title}</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-16 border-t border-[var(--border-subtle)]">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] text-center mb-2">Simple, transparent pricing</h2>
        <p className="text-sm text-[var(--text-secondary)] text-center mb-10">14-day free trial. No credit card required.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRICING.map((plan) => (
            <div key={plan.name} className={`rounded-[8px] border p-6 ${plan.highlight ? "border-[var(--accent)] bg-[var(--bg-surface)]" : "border-[var(--border)] bg-[var(--bg-surface)]"}`}>
              {plan.highlight && (
                <div className="text-[10px] font-semibold text-[var(--accent)] uppercase tracking-wide mb-2">Most popular</div>
              )}
              <h3 className="text-base font-semibold text-[var(--text-primary)]">{plan.name}</h3>
              <div className="flex items-end gap-1 my-3">
                <span className="text-3xl font-bold text-[var(--text-primary)]">{plan.price}</span>
                <span className="text-sm text-[var(--text-tertiary)] mb-0.5">{plan.period}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mb-4">{plan.description}</p>
              <Button variant={plan.highlight ? "default" : "secondary"} className="w-full mb-5" onClick={() => navigate("/app/overview")}>
                {plan.cta}
              </Button>
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <CheckCircle size={12} className="text-[var(--success-fg)] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 py-16 border-t border-[var(--border-subtle)]">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-4">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)]">
              <summary className="px-4 py-3 text-sm font-medium text-[var(--text-primary)] cursor-pointer list-none flex items-center justify-between">
                {faq.q}
                <span className="text-[var(--text-tertiary)] group-open:rotate-180 transition-transform">▾</span>
              </summary>
              <div className="px-4 pb-4">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--border-subtle)] py-16 px-6 text-center">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-3">Ready to modernize your GRC program?</h2>
        <p className="text-sm text-[var(--text-secondary)] mb-6">Join hundreds of security teams using HelixGRC to pass audits faster.</p>
        <Button onClick={() => navigate("/app/overview")}>
          Open the demo
          <ArrowRight size={14} />
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-8 px-6 text-center text-xs text-[var(--text-tertiary)]">
        <p>© 2024 Helix Security Inc. · SOC 2 Type II · ISO 27001 · Privacy Policy · Terms of Service</p>
      </footer>
    </div>
  );
}
