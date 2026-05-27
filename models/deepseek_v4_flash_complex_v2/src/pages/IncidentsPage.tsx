/* file: src/pages/IncidentsPage.tsx */

import { useMemo } from 'react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { FilterBar, type FilterConfig } from '../components/ui/FilterBar.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';
import { useUrlArrayState } from '../hooks/useUrlState.ts';

const sevColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  sev1: 'danger', sev2: 'warning', sev3: 'info', sev4: 'default',
};

const stateColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  open: 'danger', investigating: 'warning', mitigated: 'info', resolved: 'success', closed: 'default',
};

const filtersConfig: FilterConfig[] = [
  { key: 'severity', label: 'Severity', type: 'multi-select', options: [
    { value: 'sev1', label: 'SEV-1' }, { value: 'sev2', label: 'SEV-2' },
    { value: 'sev3', label: 'SEV-3' }, { value: 'sev4', label: 'SEV-4' },
  ]},
  { key: 'state', label: 'State', type: 'multi-select', options: [
    { value: 'open', label: 'Open' }, { value: 'investigating', label: 'Investigating' },
    { value: 'mitigated', label: 'Mitigated' }, { value: 'resolved', label: 'Resolved' }, { value: 'closed', label: 'Closed' },
  ]},
];

export default function IncidentsPage() {
  const incidents = useEntitiesStore((s) => s.incidents);
  const [severityFilter, setSeverityFilter] = useUrlArrayState('severity');
  const [stateFilter, setStateFilter] = useUrlArrayState('state');

  const filtered = useMemo(() => {
    let result = [...incidents];
    if (severityFilter.length > 0) result = result.filter((i) => severityFilter.includes(i.severity));
    if (stateFilter.length > 0) result = result.filter((i) => stateFilter.includes(i.state));
    return result;
  }, [incidents, severityFilter, stateFilter]);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Incidents</h1>
      <FilterBar
        filters={filtersConfig}
        values={{ severity: severityFilter, state: stateFilter } as Record<string, string | string[]>}
        onChange={(k, v) => { if (k === 'severity') setSeverityFilter(v as string[]); else if (k === 'state') setStateFilter(v as string[]); }}
        onClear={() => { setSeverityFilter([]); setStateFilter([]); }}
      />
      <div className="space-y-2">
        {filtered.map((inc) => (
          <Card key={inc.id} className="hover:border-[var(--border-strong)] cursor-pointer transition-colors">
            <div className="flex items-center gap-3">
              <Badge variant={sevColors[inc.severity]} size="sm">{inc.severity.toUpperCase()}</Badge>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[12px] text-[var(--text-secondary)]">{inc.id}</span>
                  <span className="text-[13px] font-medium text-[var(--text-primary)] truncate">{inc.title}</span>
                </div>
                <div className="flex items-center gap-3 mt-0.5 text-[11px] text-[var(--text-tertiary)]">
                  <span>Detected: {new Date(inc.detectedAt).toLocaleDateString()}</span>
                  {inc.timeToMitigate && <span>TTM: {Math.round(inc.timeToMitigate / 3600)}h</span>}
                  {inc.timeToResolve && <span>TTR: {Math.round(inc.timeToResolve / 3600)}h</span>}
                </div>
              </div>
              <Badge variant={stateColors[inc.state]} size="sm">{inc.state}</Badge>
              <Avatar name={inc.ownerId} size="sm" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}