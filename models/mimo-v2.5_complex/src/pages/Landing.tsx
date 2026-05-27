import { Shield, CheckCircle, AlertTriangle, FileText, Building2, Lock, BarChart3, Activity } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[var(--bg-app)]">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-[var(--accent)]" />
          <span className="text-lg font-bold text-[var(--text-primary)]">HelixGRC</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-[13px] text-[var(--text-secondary)]">
          <a href="#platform" className="hover:text-[var(--text-primary)]">Platform</a>
          <a href="#frameworks" className="hover:text-[var(--text-primary)]">Frameworks</a>
          <a href="#customers" className="hover:text-[var(--text-primary)]">Customers</a>
          <a href="#pricing" className="hover:text-[var(--text-primary)]">Pricing</a>
        </div>
        <div className="flex items-center gap-3">
          <a href="/app" className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Sign in</a>
          <a href="/app" className="px-4 py-2 rounded-[6px] bg-[var(--accent)] text-[var(--accent-fg)] text-[13px] font-medium hover:bg-[var(--accent-hover)] transition-colors">
            Book a demo
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
          The control plane for your compliance program.
        </h1>
        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-8">
          Consolidate SOC 2, ISO 27001, and HIPAA into one workspace with continuous evidence collection.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a href="/app" className="px-6 py-3 rounded-[6px] bg-[var(--accent)] text-[var(--accent-fg)] font-medium hover:bg-[var(--accent-hover)] transition-colors">
            Book a demo
          </a>
          <a href="/app" className="px-6 py-3 rounded-[6px] border border-[var(--border)] text-[var(--text-primary)] font-medium hover:bg-[var(--bg-surface-2)] transition-colors">
            Open live demo →
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 bg-[var(--bg-surface)]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] text-center mb-12">Platform Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Frameworks', desc: 'SOC 2, ISO 27001, HIPAA, GDPR, PCI-DSS' },
              { icon: CheckCircle, title: 'Controls', desc: '120+ controls with multi-framework mapping' },
              { icon: FileText, title: 'Evidence', desc: 'Automated collection with renewal tracking' },
              { icon: AlertTriangle, title: 'Risks', desc: 'Risk register with heat map visualization' },
              { icon: Building2, title: 'Vendors', desc: 'Third-party risk assessments and tiering' },
              { icon: BarChart3, title: 'Audits', desc: 'Audit management with findings tracking' },
              { icon: Activity, title: 'Incidents', desc: 'Incident response with timeline tracking' },
              { icon: Lock, title: 'Policies', desc: 'Version control with approval workflows' },
            ].map((feature) => (
              <div key={feature.title} className="p-4 rounded-lg border border-[var(--border-subtle)]">
                <feature.icon className="h-8 w-8 text-[var(--accent)] mb-3" />
                <h3 className="text-[14px] font-semibold text-[var(--text-primary)] mb-1">{feature.title}</h3>
                <p className="text-[13px] text-[var(--text-secondary)]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-[12px] text-[var(--text-tertiary)]">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span>© 2026 HelixGRC. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <span>SOC 2 Type II Certified</span>
            <span>ISO 27001 Certified</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
