// file: src/pages/landing/LandingFeatures.tsx
import {
  Shield, FileText, AlertTriangle, Building2,
  ClipboardCheck, Siren, ScrollText, Users,
  ArrowRight, Database, Server, HardDrive,
} from "lucide-react";

const logos = [
  "Vercara", "Northwind", "Cascade Health", "Meridian Pay",
  "Atlas Research", "Prisma Trade", "Teton Systems",
];

const problems = [
  {
    title: "Audit prep shouldn't take months.",
    desc: "Teams spend 40% of their time gathering evidence and chasing screenshots. HelixGRC automates collection so you're always audit-ready, not scrambling weeks before.",
  },
  {
    title: "Multiple frameworks, one reality.",
    desc: "SOC 2, ISO 27001, HIPAA, GDPR — each auditor wants something different. Map controls once and satisfy every framework simultaneously.",
  },
  {
    title: "Risk isn't a spreadsheet problem.",
    desc: "Static risk registers go stale the moment they're saved. Real-time heat maps, automated scoring, and treatment tracking keep your risk posture current.",
  },
];

const featureCards = [
  {
    icon: <Shield className="h-5 w-5" />, title: "Frameworks",
    desc: "Map controls across multiple compliance frameworks in one place.",
    bullets: ["SOC 2, ISO 27001, HIPAA, GDPR, PCI-DSS", "Cross-walk mapping engine", "Framework version tracking"],
  },
  {
    icon: <ClipboardCheck className="h-5 w-5" />, title: "Controls",
    desc: "Define, test, and monitor your security controls.",
    bullets: ["80+ built-in control templates", "Automated review cadence", "Bulk status updates"],
  },
  {
    icon: <FileText className="h-5 w-5" />, title: "Evidence",
    desc: "Automated evidence collection with expiration tracking.",
    bullets: ["API + manual collection", "Calendar view by due date", "Auto-expiration alerts"],
  },
  {
    icon: <AlertTriangle className="h-5 w-5" />, title: "Risks",
    desc: "Identify, assess, and treat risks with real-time heat maps.",
    bullets: ["5x5 likelihood × impact matrix", "Treatment plans with actions", "Residual score tracking"],
  },
  {
    icon: <Building2 className="h-5 w-5" />, title: "Vendors",
    desc: "Manage third-party risk with automated questionnaires.",
    bullets: ["Tier-based risk classification", "Contract renewal tracking", "12-category assessments"],
  },
  {
    icon: <Users className="h-5 w-5" />, title: "Audits",
    desc: "Streamline internal and external audit workflows.",
    bullets: ["State machine tracking", "Evidence request kanban", "Finding remediation"],
  },
  {
    icon: <Siren className="h-5 w-5" />, title: "Incidents",
    desc: "Track security incidents from detection to post-mortem.",
    bullets: ["Severity classification (1-4)", "Timeline with timestamps", "Automated post-mortem"],
  },
  {
    icon: <ScrollText className="h-5 w-5" />, title: "Policies",
    desc: "Version-controlled policy management with approvals.",
    bullets: ["Side-by-side version diff", "Approval workflows", "Annual review reminders"],
  },
];

const badges = [
  "SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS", "CSA STAR",
];

export function LandingFeatures() {
  return (
    <>
      {/* Logos */}
      <section className="py-12 px-4 border-t border-border-subtle">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-[12px] font-medium uppercase tracking-[0.08em] text-text-tertiary mb-6">
            Trusted by compliance teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {logos.map((name) => (
              <span key={name} className="text-[15px] font-semibold text-text-tertiary/60">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-16 px-4 bg-bg-surface-2">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[28px] font-bold text-text-primary text-center mb-3">Problems we solve</h2>
          <p className="text-center text-text-secondary text-[14px] mb-10 max-w-xl mx-auto">
            Compliance is broken. We fixed it.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((p) => (
              <div key={p.title} className="p-5 rounded-[var(--radius-card)] bg-bg-surface border border-border-subtle">
                <h3 className="text-[16px] font-semibold text-text-primary mb-2">{p.title}</h3>
                <p className="text-[13px] text-text-secondary leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section id="platform" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[28px] font-bold text-text-primary text-center mb-3">Everything you need</h2>
          <p className="text-center text-text-secondary text-[14px] mb-10 max-w-xl mx-auto">
            One platform for your entire GRC program.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featureCards.map((f) => (
              <div key={f.title} className="p-4 rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface hover:border-border transition-colors">
                <div className="text-accent mb-2">{f.icon}</div>
                <h3 className="text-[14px] font-semibold text-text-primary mb-1">{f.title}</h3>
                <p className="text-[12px] text-text-secondary mb-2">{f.desc}</p>
                <ul className="space-y-1">
                  {f.bullets.map((b, i) => (
                    <li key={i} className="text-[11px] text-text-tertiary flex items-start gap-1.5">
                      <ArrowRight className="h-3 w-3 mt-0.5 flex-shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Continuous evidence flow */}
      <section className="py-16 px-4 bg-bg-surface-2">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[28px] font-bold text-text-primary mb-3">Continuous evidence collection</h2>
          <p className="text-text-secondary text-[14px] mb-10">
            Stop collecting screenshots manually. Connect your stack and let evidence flow.
          </p>
          <div className="flex items-center justify-center gap-6 md:gap-12 flex-wrap">
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-xl bg-bg-surface border border-border flex items-center justify-center">
                <Database className="h-7 w-7 text-accent" />
              </div>
              <span className="text-[13px] font-medium text-text-primary">Source</span>
              <span className="text-[11px] text-text-tertiary">AWS, GitHub, Okta</span>
            </div>
            <ArrowRight className="h-5 w-5 text-text-tertiary hidden sm:block" />
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-xl bg-bg-surface border border-border flex items-center justify-center">
                <Server className="h-7 w-7 text-accent" />
              </div>
              <span className="text-[13px] font-medium text-text-primary">Collector</span>
              <span className="text-[11px] text-text-tertiary">API + scheduled jobs</span>
            </div>
            <ArrowRight className="h-5 w-5 text-text-tertiary hidden sm:block" />
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-xl bg-bg-surface border border-border flex items-center justify-center">
                <HardDrive className="h-7 w-7 text-accent" />
              </div>
              <span className="text-[13px] font-medium text-text-primary">Control</span>
              <span className="text-[11px] text-text-tertiary">Auto-attached evidence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance badges + quote */}
      <section className="py-12 px-4 border-t border-border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {badges.map((b) => (
              <span key={b} className="px-3 py-1.5 rounded-full border border-border text-[12px] font-medium text-text-secondary">
                {b}
              </span>
            ))}
          </div>
          <div className="max-w-lg mx-auto text-center p-6 rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface">
            <p className="text-[15px] text-text-secondary italic leading-relaxed mb-3">
              "HelixGRC cut our SOC 2 audit prep from six weeks to three days. Our auditor now has read-only access and pulls evidence directly."
            </p>
            <div className="text-[13px] font-semibold text-text-primary">Sarah Okonkwo</div>
            <div className="text-[12px] text-text-tertiary">CISO, Cascade Health</div>
          </div>
        </div>
      </section>
    </>
  );
}
