/* file: src/pages/AuditsPage.tsx */

import { useMemo } from 'react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Progress } from '../components/ui/Progress.tsx';
import { Tabs } from '../components/ui/Tabs.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';
import { useUrlState } from '../hooks/useUrlState.ts';


const auditStateTabs = [
  { id: 'all', label: 'All Audits' },
  { id: 'scoping', label: 'Scoping' },
  { id: 'fieldwork', label: 'Fieldwork' },
  { id: 'remediation', label: 'Remediation' },
  { id: 'issued', label: 'Issued' },
  { id: 'closed', label: 'Closed' },
];

export default function AuditsPage() {
  const audits = useEntitiesStore((s) => s.audits);
  const [activeTab, setActiveTab] = useUrlState('tab', 'all');

  const filtered = useMemo(() => {
    if (activeTab === 'all') return audits;
    return audits.filter((a) => a.state === activeTab);
  }, [audits, activeTab]);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Audits</h1>
      <Tabs tabs={auditStateTabs} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="space-y-2">
        {filtered.map((a) => (
          <Card key={a.id} className="hover:border-[var(--border-strong)] cursor-pointer transition-colors">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-semibold text-[var(--text-primary)]">{a.name}</span>
                  <Badge size="sm">{a.state}</Badge>
                </div>
                <div className="flex items-center gap-3 mt-1 text-[12px] text-[var(--text-secondary)]">
                  <span>{a.frameworkKey.toUpperCase()}</span>
                  <span>Lead: {a.leadAuditor}</span>
                  <span>Scope: {new Date(a.scopeWindowStart).toLocaleDateString()} - {new Date(a.scopeWindowEnd).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[12px] text-[var(--text-secondary)]">{a.findings.length} findings</div>
                <div className="flex items-center gap-2 mt-1">
                  <Progress value={a.evidenceRequestProgress} max={100} size="sm" className="w-20" />
                  <span className="text-[11px] text-[var(--text-tertiary)]">{a.evidenceRequestProgress}%</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}