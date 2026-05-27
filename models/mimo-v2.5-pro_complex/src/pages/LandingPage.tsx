import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Shield, FileText, AlertTriangle, Building2, ClipboardCheck, AlertOctagon,
  FileSignature, ChevronDown, Star, CheckCircle, ArrowRight,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { StatusDot } from "../components/ui/StatusDot";

const features = [
  { name: "Frameworks", icon: Shield, description: "Manage SOC 2, ISO 27001, HIPAA, GDPR, and PCI DSS in one place", items: ["Map controls across frameworks", "Track implementation progress", "Export compliance reports"] },
  { name: "Controls", icon: FileText, description: "Centralized control library with cross-framework mapping", items: ["120+ pre-built control templates", "Evidence linkage and tracking", "Automated review reminders"] },
  { name: "Evidence", icon: ClipboardCheck, description: "Automated evidence collection with renewal tracking", items: ["Connect to 20+ data sources", "Continuous evidence gathering", "Expiry alerts and renewals"] },
  { name: "Risks", icon: AlertTriangle, description: "Quantified risk register with treatment workflows", items: ["5×5 likelihood × impact scoring", "Treatment plan management", "Risk owner assignments"] },
  { name: "Vendors", icon: Building2, description: "Third-party risk management with automated assessments", items: ["Vendor security questionnaires", "Contract and renewal tracking", "Tiered risk classification"] },
  { name: "Audits", icon: ClipboardCheck, description: "End-to-end audit management for external assessors", items: ["Audit workflow management", "Evidence request tracking", "Finding remediation workflows"] },
  { name: "Incidents", icon: AlertOctagon, description: "Incident response with severity tracking and post-mortems", items: ["Severity-based triage", "Timeline and state tracking", "Post-mortem documentation"] },
  { name: "Policies", icon: FileSignature, description: "Policy lifecycle management with version control", items: ["Version history and diffs", "Approval workflows", "Attestation tracking"] },
];

const faqs = [
  { q: "How long does implementation take?", a: "Most teams are fully onboarded within 2-4 weeks. We provide dedicated implementation support, pre-built control templates, and automated evidence collection to accelerate your timeline." },
  { q: "Can external auditors access the platform?", a: "Yes. You can invite external auditors with scoped, read-only access to specific frameworks, controls, and evidence. They can review documentation, request additional evidence, and track remediation progress." },
  { q: "How long is evidence retained?", a: "Evidence is retained for the duration of your subscription plus 3 years. You can configure custom retention policies per evidence type. All data is encrypted at rest and in transit." },
  { q: "Do you support SSO?", a: "Yes. We support SAML 2.0 and OIDC-based SSO with providers like Okta, Azure AD, Google Workspace, and OneLogin. SSO is available on the Scale and Enterprise plans." },
  { q: "Can we run HelixGRC on-premise?", a: "Enterprise plan customers can deploy HelixGRC in their own VPC. We provide Docker images, Helm charts, and deployment guides for AWS, GCP, and Azure." },
  { q: "Where is data stored?", a: "By default, all data is stored in US-East (AWS us-east-1). Enterprise customers can choose EU (Frankfurt), APAC (Sydney), or UK (London) regions for data residency compliance." },
  { q: "How does pricing work?", a: "Pricing is based on the number of active controls and evidence items. Growth starts at $499/month for up to 50 controls. Scale is $1,299/month for up to 200 controls. Enterprise is custom." },
  { q: "Can we migrate from Vanta/Drata?", a: "Yes. We offer guided migration from Vanta, Drata, and other GRC platforms. Our team helps map your existing controls, import evidence, and configure frameworks. Typical migration takes 1-2 weeks." },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[var(--bg-app)]">
      {/* Top nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-lg font-bold text-[var(--text-primary)]">
            HelixGRC
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <a href="#platform" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Platform</a>
            <a href="#frameworks" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Frameworks</a>
            <a href="#customers" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Customers</a>
            <a href="#pricing" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Pricing</a>
            <a href="#docs" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Docs</a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">Sign in</Button>
          <Button size="sm">Book a demo</Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-6 leading-tight">
              The control plane for your compliance program.
            </h1>
            <p className="text-lg text-[var(--text-secondary)] mb-8">
              Consolidate SOC 2, ISO 27001, and HIPAA into one workspace with continuous evidence collection,
              automated monitoring, and real-time compliance dashboards.
            </p>
            <div className="flex gap-3">
              <Button size="lg">Book a demo</Button>
              <Link to="/app">
                <Button variant="secondary" size="lg">
                  Open live demo <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Mini controls table */}
          <Card className="overflow-hidden">
            <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-2)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Controls</h3>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {[
                { id: "CTL-00001", name: "Access Control Policy", status: "implemented", fw: "SOC 2" },
                { id: "CTL-00002", name: "Encryption at Rest", status: "implemented", fw: "ISO 27001" },
                { id: "CTL-00003", name: "Incident Response Plan", status: "in_progress", fw: "HIPAA" },
                { id: "CTL-00004", name: "Vendor Risk Assessment", status: "needs_review", fw: "GDPR" },
                { id: "CTL-00005", name: "Data Retention Policy", status: "failing", fw: "PCI DSS" },
              ].map((ctrl) => (
                <div key={ctrl.id} className="flex items-center gap-3 px-4 py-2.5">
                  <span className="font-mono text-xs text-[var(--text-tertiary)] w-20">{ctrl.id}</span>
                  <span className="flex-1 text-sm text-[var(--text-primary)]">{ctrl.name}</span>
                  <Badge variant={ctrl.status === "implemented" ? "success" : ctrl.status === "in_progress" ? "info" : ctrl.status === "needs_review" ? "warning" : "danger"}>
                    <StatusDot color={ctrl.status === "implemented" ? "success" : ctrl.status === "in_progress" ? "info" : ctrl.status === "needs_review" ? "warning" : "danger"} />
                    {ctrl.status.replace("_", " ")}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">{ctrl.fw}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Customer logos */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] text-center mb-8">
            Trusted by security teams at leading B2B companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {["Stripe", "Notion", "Linear", "Vercel", "Figma", "Datadog", "Snowflake"].map((name) => (
              <span key={name} className="text-lg font-semibold text-[var(--text-tertiary)] opacity-60">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Problems we solve */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-12 text-center">
          Problems we solve
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Evidence chaos", description: "Stop chasing screenshots and exports across 15 different tools. HelixGRC connects to your stack and collects evidence automatically on a configurable cadence." },
            { title: "Audit panic", description: "No more scrambling when the auditor calls. Every control, every piece of evidence, every finding is already organized and ready to share with one click." },
            { title: "Risk register that nobody updates", description: "Turn your static spreadsheet into a living risk register with owner assignments, treatment workflows, and automated review reminders." },
          ].map((problem) => (
            <Card key={problem.title}>
              <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{problem.title}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{problem.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Platform features */}
      <section id="platform" className="bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4 text-center">
            One platform for your entire compliance program
          </h2>
          <p className="text-center text-[var(--text-secondary)] mb-12 max-w-2xl mx-auto">
            Eight integrated modules that share data, automate workflows, and keep your compliance posture current.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.name} className="hover:border-[var(--border)] transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[var(--bg-surface-2)] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-[var(--text-tertiary)]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">{feature.name}</h3>
                  <p className="text-xs text-[var(--text-secondary)] mb-3">{feature.description}</p>
                  <ul className="space-y-1.5">
                    {feature.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[var(--text-tertiary)]">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[var(--success-fg)] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Continuous evidence */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-12 text-center">
          Continuous evidence collection
        </h2>
        <div className="flex items-center justify-center gap-8">
          <Card className="w-48 text-center">
            <p className="text-sm font-semibold text-[var(--text-primary)]">Source</p>
            <p className="text-xs text-[var(--text-tertiary)]">AWS, Okta, GitHub…</p>
          </Card>
          <ArrowRight className="w-6 h-6 text-[var(--text-tertiary)]" />
          <Card className="w-48 text-center">
            <p className="text-sm font-semibold text-[var(--text-primary)]">Collector</p>
            <p className="text-xs text-[var(--text-tertiary)]">Automated extraction</p>
          </Card>
          <ArrowRight className="w-6 h-6 text-[var(--text-tertiary)]" />
          <Card className="w-48 text-center">
            <p className="text-sm font-semibold text-[var(--text-primary)]">Control</p>
            <p className="text-xs text-[var(--text-tertiary)]">Linked and verified</p>
          </Card>
        </div>
      </section>

      {/* Compliance badges */}
      <section className="bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {["SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS", "CSA STAR"].map((badge) => (
              <div key={badge} className="px-4 py-2 rounded-full border border-[var(--border)] text-sm font-medium text-[var(--text-secondary)]">
                {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer quote */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <Card className="p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[var(--bg-surface-2)] flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 text-[var(--warning-fg)]" />
            </div>
            <div>
              <blockquote className="text-lg text-[var(--text-primary)] mb-4">
                "HelixGRC cut our SOC 2 preparation time from 6 weeks to 2 weeks. The continuous evidence collection
                alone saved our team 40+ hours per audit cycle. It's the only GRC tool that actually gets used daily."
              </blockquote>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">Alex Rivera</p>
                <p className="text-sm text-[var(--text-tertiary)]">Head of Security, Meridian Financial</p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4 text-center">
            Simple, transparent pricing
          </h2>
          <p className="text-center text-[var(--text-secondary)] mb-12">
            Start with Growth, scale as your compliance program matures.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Growth", price: "$499", period: "/month", description: "For early-stage companies starting their compliance journey", features: ["Up to 50 controls", "2 frameworks", "5,000 evidence items", "Email support", "Basic reporting"], popular: false },
              { name: "Scale", price: "$1,299", period: "/month", description: "For growing companies with multiple compliance requirements", features: ["Up to 200 controls", "All frameworks", "15,000 evidence items", "Priority support", "Advanced reporting", "SSO", "API access"], popular: true },
              { name: "Enterprise", price: "Custom", period: "", description: "For large organizations with complex compliance needs", features: ["Unlimited controls", "All frameworks", "Unlimited evidence", "Dedicated support", "Custom reports", "SSO + SCIM", "API access", "On-prem option"], popular: false },
            ].map((tier) => (
              <Card key={tier.name} className={`relative ${tier.popular ? "border-[var(--accent)]" : ""}`}>
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="info">Most popular</Badge>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">{tier.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-3xl font-bold text-[var(--text-primary)]">{tier.price}</span>
                    {tier.period && <span className="text-sm text-[var(--text-tertiary)]">{tier.period}</span>}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mb-6">{tier.description}</p>
                  <Button variant={tier.popular ? "primary" : "secondary"} className="w-full mb-6">
                    {tier.name === "Enterprise" ? "Contact sales" : "Start free trial"}
                  </Button>
                  <ul className="space-y-2">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                        <CheckCircle className="w-4 h-4 text-[var(--success-fg)] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-12 text-center">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-[var(--border-subtle)] rounded-[var(--radius-card)]">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex items-center justify-between w-full px-4 py-3 text-left"
              >
                <span className="text-sm font-medium text-[var(--text-primary)]">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-[var(--text-tertiary)] transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && (
                <div className="px-4 pb-3">
                  <p className="text-sm text-[var(--text-secondary)]">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Product</h4>
              <ul className="space-y-2">
                {["Platform", "Frameworks", "Pricing", "Changelog"].map((link) => (
                  <li key={link}><a href="#" className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Resources</h4>
              <ul className="space-y-2">
                {["Documentation", "API Reference", "Blog", "Guides"].map((link) => (
                  <li key={link}><a href="#" className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Company</h4>
              <ul className="space-y-2">
                {["About", "Careers", "Contact", "Security"].map((link) => (
                  <li key={link}><a href="#" className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Legal</h4>
              <ul className="space-y-2">
                {["Privacy", "Terms", "DPA", "Cookie Policy"].map((link) => (
                  <li key={link}><a href="#" className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex items-center justify-between pt-8 border-t border-[var(--border-subtle)]">
            <span className="text-sm font-bold text-[var(--text-primary)]">HelixGRC</span>
            <div className="flex items-center gap-4">
              {["SOC 2 Type II", "ISO 27001"].map((badge) => (
                <div key={badge} className="px-3 py-1 rounded-full border border-[var(--border)] text-[10px] font-medium text-[var(--text-tertiary)]">
                  {badge}
                </div>
              ))}
            </div>
            <p className="text-xs text-[var(--text-tertiary)]">© 2026 HelixGRC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
