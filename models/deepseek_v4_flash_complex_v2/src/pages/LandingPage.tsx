/* file: src/pages/LandingPage.tsx */

import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Card } from '../components/ui/Card.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { LandingFAQ } from './landing/LandingFAQ.tsx';
import { logos, features, pricingPlans } from './landing/LandingData.ts';

const heroRows = [
  { id: 'CTL-04219', name: 'Access Review Policy', status: 'Implemented', fw: 'SOC 2', statusV: 'success' as const },
  { id: 'CTL-04220', name: 'Encryption Standards', status: 'In Progress', fw: 'ISO 27001', statusV: 'info' as const },
  { id: 'CTL-04221', name: 'Incident Response Plan', status: 'Needs Review', fw: 'HIPAA', statusV: 'warning' as const },
  { id: 'CTL-04222', name: 'Vendor Due Diligence', status: 'Failing', fw: 'SOC 2', statusV: 'danger' as const },
  { id: 'CTL-04223', name: 'Data Retention Schedule', status: 'Implemented', fw: 'GDPR', statusV: 'success' as const },
];

const problems = [
  { title: 'Evidence chaos', desc: 'Spreadsheets, shared drives, and Slack messages are not a compliance system. Evidence gets lost, expires without notice, and auditors send it back.' },
  { title: 'Audit panic', desc: 'When the auditor arrives, teams scramble to gather screenshots, config exports, and policy docs. Every audit becomes a fire drill.' },
  { title: 'Risk register that nobody updates', desc: 'Risk assessments happen annually in a document that sits in a folder. By month three the scores are stale.' },
];

const footerCols = [
  { title: 'Product', links: ['Platform', 'Frameworks', 'Integrations', 'API', 'Changelog'] },
  { title: 'Company', links: ['About', 'Customers', 'Careers', 'Blog', 'Press'] },
  { title: 'Resources', links: ['Docs', 'Help Center', 'Community', 'Status', 'Security'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'DPA', 'Subprocessors', 'Cookie Policy'] },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-app)]">
      <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="flex items-center gap-8">
          <span className="text-[16px] font-bold text-[var(--text-primary)]">HelixGRC</span>
          <nav className="hidden md:flex items-center gap-5 text-[13px] text-[var(--text-secondary)]">
            {['Platform', 'Frameworks', 'Customers', 'Pricing', 'Docs'].map((l) => (
              <a key={l} href="#" className="hover:text-[var(--text-primary)] transition-colors">{l}</a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost">Sign in</Button>
          <Button>Book a demo</Button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-[40px] md:text-[52px] font-bold text-[var(--text-primary)] leading-[1.1] tracking-[-0.02em]">
            The control plane for your compliance program.
          </h1>
          <p className="text-[16px] text-[var(--text-secondary)] mt-5 max-w-2xl mx-auto leading-relaxed">
            Consolidate SOC 2, ISO 27001, and HIPAA into one workspace with continuous 
            evidence collection, automated control testing, and auditor-ready reporting.
          </p>
          <div className="flex items-center justify-center gap-3 mt-8">
            <Button size="md" className="h-10 px-5">Book a demo</Button>
            <Link to="/app"><Button variant="secondary" size="md" className="h-10 px-5">Open live demo</Button></Link>
          </div>
        </div>
        <div className="mt-12 max-w-2xl mx-auto">
          <Card className="p-0 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-2)]">
                  {['ID', 'Control', 'Status', 'Framework'].map((h) => (
                    <th key={h} className="px-4 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {heroRows.map((row) => (
                  <tr key={row.id} className="border-b border-[var(--border-subtle)] last:border-b-0">
                    <td className="px-4 py-2 font-mono text-[12px] text-[var(--text-secondary)]">{row.id}</td>
                    <td className="px-4 py-2 text-[13px] text-[var(--text-primary)]">{row.name}</td>
                    <td className="px-4 py-2"><Badge variant={row.statusV} size="sm">{row.status}</Badge></td>
                    <td className="px-4 py-2"><Badge size="sm">{row.fw}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </section>

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-center gap-8 flex-wrap">
          <span className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium">Trusted by</span>
          {logos.map((l) => <span key={l} className="text-[14px] font-bold text-[var(--text-disabled)] tracking-[0.04em]">{l}</span>)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((p) => (
            <div key={p.title}>
              <h3 className="text-[14px] font-semibold text-[var(--text-primary)] mb-2">{p.title}</h3>
              <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => (
              <Card key={f.title}>
                <div className="text-xl mb-2">{f.icon}</div>
                <h4 className="text-[13px] font-semibold text-[var(--text-primary)] mb-2">{f.title}</h4>
                <ul className="space-y-1">
                  {f.bullets.map((b) => <li key={b} className="text-[12px] text-[var(--text-secondary)] flex items-start gap-1.5"><span className="text-[var(--text-tertiary)] mt-0.5">·</span>{b}</li>)}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {['SOC 2 Type II', 'ISO 27001', 'HIPAA', 'GDPR', 'PCI DSS', 'CSA STAR'].map((badge) => (
            <div key={badge} className="flex items-center gap-2 px-3 py-1.5 border border-[var(--border)] rounded-[6px]">
              <Check size={14} className="text-[var(--success-fg)]" />
              <span className="text-[12px] font-medium text-[var(--text-secondary)]">{badge}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <Card className="max-w-xl mx-auto">
            <p className="text-[14px] text-[var(--text-primary)] italic leading-relaxed">
              &ldquo;HelixGRC cut our SOC 2 evidence collection time by 80%. What used to take two weeks of 
              manual screenshots now happens automatically. Our auditor noticed.&rdquo;
            </p>
            <div className="flex items-center justify-center gap-3 mt-4">
              <Avatar name="Jordan Liu" />
              <div className="text-left">
                <div className="text-[13px] font-medium text-[var(--text-primary)]">Jordan Liu</div>
                <div className="text-[11px] text-[var(--text-tertiary)]">Head of Security, PayBridge Financial</div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-[24px] font-semibold text-[var(--text-primary)] text-center mb-8">Simple pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pricingPlans.map((plan) => (
            <Card key={plan.name} className={`relative ${plan.popular ? 'ring-2 ring-[var(--accent)]' : ''}`}>
              {plan.popular && <Badge variant="info" size="sm" className="absolute -top-2.5 left-1/2 -translate-x-1/2">Most popular</Badge>}
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-[28px] font-bold text-[var(--text-primary)]">{plan.price}</span>
                <span className="text-[13px] text-[var(--text-tertiary)]">{plan.period}</span>
              </div>
              <ul className="mt-4 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-[var(--text-secondary)]">
                    <Check size={14} className="mt-0.5 text-[var(--success-fg)] flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button variant={plan.popular ? 'primary' : 'secondary'} className="w-full">
                  {plan.name === 'Enterprise' ? 'Contact sales' : 'Start trial'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <LandingFAQ />

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerCols.map((col) => (
              <div key={col.title}>
                <span className="text-[13px] font-bold text-[var(--text-primary)]">{col.title}</span>
                <div className="mt-3 space-y-2 text-[12px] text-[var(--text-secondary)]">
                  {col.links.map((l) => <div key={l} className="hover:text-[var(--text-primary)] cursor-pointer">{l}</div>)}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between text-[12px] text-[var(--text-tertiary)]">
            <span>HelixGRC</span>
            <div className="flex items-center gap-3"><span>SOC 2 Type II</span><span>ISO 27001</span></div>
          </div>
        </div>
      </footer>
    </div>
  );
}