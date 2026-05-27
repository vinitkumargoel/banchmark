import { useMemo } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useUrlState } from '@/hooks/useUrlState';
import { Link } from 'react-router-dom';
import { CalendarCheck, Cloud, CircleHelp, CreditCard, Database, FlagTriangleRight, Shield, ShieldPlus, Users } from 'lucide-react';

const faq = [
  ['How long to implement?', 'Typical rollout is 4–8 weeks with phased onboarding.'],
  ['Can auditors have direct evidence access?', 'Yes, you can share read-only auditor profiles by program.'],
  ['How long are evidence files retained?', 'Retention windows are customizable per framework and entity policy.'],
  ['Can I use SSO?', 'Yes. SAML and OIDC connectors are supported through integrations.'],
  ['On-premise support?', 'We support hybrid and edge upload APIs for strict environments.'],
  ['Data residency options?', 'Your data residency policy is enforced at project and workspace level.'],
  ['How is pricing calculated?', 'Pricing tracks evidence volume, task throughput, and connected seats.'],
  ['From what platform do I migrate?', 'CSV or API import supports most existing GRC spreadsheets.'],
];

export function LandingPage() {
  const controlsTable = useMemo(
    () => [
      { id: 'CTL-00001', status: 'implemented', framework: 'SOC 2', name: 'Access revocation' },
      { id: 'CTL-00017', status: 'failing', framework: 'ISO 27001', name: 'Network monitoring' },
      { id: 'CTL-00042', status: 'in_progress', framework: 'HIPAA', name: 'Backup integrity' },
      { id: 'CTL-00077', status: 'needs_review', framework: 'GDPR', name: 'Data retention' },
      { id: 'CTL-00099', status: 'not_started', framework: 'PCI-DSS', name: 'Alert triage' },
    ],
    [],
  );

  return (
    <div className="mx-auto max-w-6xl space-y-10 p-4">
      <section className="grid gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-8 md:grid-cols-[1.1fr,1fr] md:grid">
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold">The control plane for your compliance program.</h1>
          <p className="max-w-xl text-sm text-[var(--text-secondary)]">
            Consolidate SOC 2, ISO 27001, and HIPAA work into one workspace with continuous evidence collection and
            auditable change history.
          </p>
          <div className="flex gap-2">
            <Button asChild>
              <a href="/app">Book a demo</a>
            </Button>
            <Button variant="secondary" asChild>
              <a href="/app">Open live demo</a>
            </Button>
          </div>
        </div>
        <Card>
          <div className="text-xs text-[var(--text-tertiary)]">Controls snapshot</div>
          <table className="mt-2 w-full text-left text-sm">
            <thead>
              <tr>
                <th>ID</th>
                <th>Status</th>
                <th>Framework</th>
              </tr>
            </thead>
            <tbody>
              {controlsTable.map((control) => (
                <tr key={control.id} className="border-t border-[var(--border)]">
                  <td className="py-2 font-mono">{control.id}</td>
                  <td><Badge tone={control.status === 'failing' ? 'danger' : 'success'}>{control.status}</Badge></td>
                  <td>{control.framework}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {['Platform', 'Frameworks', 'Customers', 'Docs'].map((item) => (
          <Card key={item}><strong>{item}</strong></Card>
        ))}
        <Button variant="secondary">Pricing</Button>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Problems we solve</h2>
        <div className="grid gap-3 md:grid-cols-3">
          <Card>
            <strong>Evidence chaos</strong>
            <p className="text-sm text-[var(--text-secondary)]">Control evidence is centralized by framework and status so auditors can validate quickly.</p>
          </Card>
          <Card>
            <strong>Audit panic</strong>
            <p className="text-sm text-[var(--text-secondary)]">Audits run from the same platform and surface every control mapping and evidence gap.</p>
          </Card>
          <Card>
            <strong>Risk register stale</strong>
            <p className="text-sm text-[var(--text-secondary)]">Risk scoring is tied to controls, tasks, and treatment so residual risk stays current.</p>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Pricing</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {['Growth', 'Scale', 'Enterprise'].map((tier) => (
            <Card key={tier}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{tier}</h3>
                {tier === 'Scale' ? <Badge tone="info">Most popular</Badge> : null}
              </div>
              <p className="text-xs text-[var(--text-secondary)]">Starter through enterprise controls and workflow depth.</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">FAQ</h2>
        <div className="space-y-2">
          {faq.map(([question, answer]) => (
            <details key={question} className="rounded border border-[var(--border)] bg-[var(--bg-surface)] p-3">
              <summary className="font-semibold">{question}</summary>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
