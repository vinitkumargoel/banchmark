/* file: src/pages/OverviewPage.tsx */

import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';

import { useEntitiesStore, selectMyTasks } from '../stores/entitiesStore.ts';


export default function OverviewPage() {
  const controls = useEntitiesStore((s) => s.controls);
  const risks = useEntitiesStore((s) => s.risks);
  const evidence = useEntitiesStore((s) => s.evidence);
  const vendors = useEntitiesStore((s) => s.vendors);
  const incidents = useEntitiesStore((s) => s.incidents);
  const audits = useEntitiesStore((s) => s.audits);
  const frameworks = useEntitiesStore((s) => s.frameworks);
  const myTasks = selectMyTasks('P-001').slice(0, 8);

  const openFindings = controls.filter((c) => c.status === 'failing').length;
  const failingControls = controls.filter((c) => c.status === 'failing').length;
  const expiringEvidence = evidence.filter((e) => e.status === 'expiring_soon').length;
  const highRisks = risks.filter((r) => r.inherentScore >= 12 && r.status !== 'closed').length;
  const vendorsDue = vendors.filter((v) => new Date(v.contractEnd).getTime() - Date.now() < 30 * 86400000).length;
  const activeIncidents = incidents.filter((i) => i.state !== 'resolved' && i.state !== 'closed').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Overview</h1>
        <div className="flex items-center gap-2 text-[11px] text-[var(--text-tertiary)]">
          <span>Last 30 days</span>
          <span>Updated {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: 'Open findings', value: openFindings, color: 'var(--danger-fg)', delta: '+2' },
          { label: 'Controls failing', value: failingControls, color: 'var(--danger-fg)', delta: '-1' },
          { label: 'Evidence expiring', value: expiringEvidence, color: 'var(--warning-fg)', delta: '+5' },
          { label: 'Open risks (high+)', value: highRisks, color: 'var(--warning-fg)', delta: '0' },
          { label: 'Vendors due', value: vendorsDue, color: 'var(--warning-fg)', delta: '+3' },
          { label: 'Active incidents', value: activeIncidents, color: 'var(--danger-fg)', delta: '-2' },
          { label: 'Controls total', value: controls.length, color: 'var(--text-primary)', delta: '' },
        ].map((kpi) => (
          <Card key={kpi.label} className="text-center">
            <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium">{kpi.label}</div>
            <div className="text-[20px] font-semibold tabular-nums mt-1" style={{ color: kpi.color }}>{kpi.value}</div>
            {kpi.delta && (
              <div className="text-[11px] text-[var(--text-tertiary)] mt-0.5">{kpi.delta} vs prev</div>
            )}
          </Card>
        ))}
      </div>

      {/* Two-column section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Control health by framework */}
        <Card>
          <h3 className="text-[13px] font-semibold text-[var(--text-primary)] mb-3">Control health by framework</h3>
          <div className="space-y-3">
            {frameworks.map((fw) => {
              const fwControls = controls.filter((c) => c.frameworkKey === fw.key);
              const total = fwControls.length || 1;
              const impl = fwControls.filter((c) => c.status === 'implemented').length;
              const inProg = fwControls.filter((c) => c.status === 'in_progress').length;
              const fail = fwControls.filter((c) => c.status === 'failing').length;
              return (
                <div key={fw.key}>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="text-[var(--text-primary)]">{fw.name}</span>
                    <span className="text-[var(--text-tertiary)]">{impl}/{total}</span>
                  </div>
                  <div className="flex h-3 rounded-full overflow-hidden bg-[var(--bg-surface-2)]">
                    <div className="bg-[var(--success-fg)]" style={{ width: `${(impl / total) * 100}%` }} />
                    <div className="bg-[var(--info-fg)]" style={{ width: `${(inProg / total) * 100}%` }} />
                    <div className="bg-[var(--danger-fg)]" style={{ width: `${(fail / total) * 100}%` }} />
                  </div>
                  <div className="flex gap-3 mt-0.5 text-[10px] text-[var(--text-tertiary)]">
                    <span className="text-[var(--success-fg)]">● {impl} implemented</span>
                    <span className="text-[var(--info-fg)]">● {inProg} in progress</span>
                    <span className="text-[var(--danger-fg)]">● {fail} failing</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Risk heat map summary */}
        <Card>
          <h3 className="text-[13px] font-semibold text-[var(--text-primary)] mb-3">Risk distribution</h3>
          <div className="text-[12px] text-[var(--text-secondary)]">
            <div className="flex justify-between mb-2">
              <span>Total risks</span><span className="font-medium text-[var(--text-primary)]">{risks.length}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>High & critical (score ≥ 12)</span><span className="font-medium text-[var(--danger-fg)]">{highRisks}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Medium (score 6-11)</span><span className="font-medium text-[var(--warning-fg)]">{risks.filter((r) => r.inherentScore >= 6 && r.inherentScore < 12).length}</span>
            </div>
            <div className="flex justify-between">
              <span>Low (score &lt; 6)</span><span className="font-medium text-[var(--success-fg)]">{risks.filter((r) => r.inherentScore < 6).length}</span>
            </div>
          </div>
          <div className="mt-4">
            <h4 className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium mb-2">By treatment</h4>
            <div className="flex gap-2 flex-wrap">
              {['mitigate', 'accept', 'transfer', 'avoid'].map((t) => (
                <Badge key={t} size="sm">{risks.filter((r) => r.treatment === t).length} {t}</Badge>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* My tasks */}
      <Card>
        <h3 className="text-[13px] font-semibold text-[var(--text-primary)] mb-3">My Tasks</h3>
        <div className="space-y-1">
          {myTasks.slice(0, 5).map((t) => (
            <div key={t.id} className="flex items-center gap-3 py-1.5 border-b border-[var(--border-subtle)] last:border-b-0">
              <span className="text-[12px] font-mono text-[var(--text-tertiary)]">{t.id}</span>
              <span className="flex-1 text-[13px] text-[var(--text-primary)] truncate">{t.title}</span>
              <Badge size="sm">{t.state.replace(/_/g, ' ')}</Badge>
              {t.dueDate && <span className="text-[11px] text-[var(--text-tertiary)]">{new Date(t.dueDate).toLocaleDateString()}</span>}
            </div>
          ))}
        </div>
      </Card>

      {/* Upcoming audit milestones */}
      <Card>
        <h3 className="text-[13px] font-semibold text-[var(--text-primary)] mb-3">Upcoming Audit Milestones</h3>
        <div className="space-y-2">
          {audits.filter((a) => a.state !== 'closed').slice(0, 5).map((a) => (
            <div key={a.id} className="flex items-center gap-3 text-[12px]">
              <span className="font-mono text-[var(--text-tertiary)]">{a.id}</span>
              <span className="flex-1 text-[var(--text-primary)]">{a.name}</span>
              <Badge size="sm">{a.state}</Badge>
              {a.nextMilestone && <span className="text-[var(--text-tertiary)]">{a.nextMilestone}</span>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}