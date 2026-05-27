/* file: src/pages/EvidencePage.tsx */

import { useMemo } from 'react';
import { CalendarDays, Table2 } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { FilterBar, type FilterConfig } from '../components/ui/FilterBar.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';
import { useUrlState, useUrlArrayState } from '../hooks/useUrlState.ts';
import type { Evidence, EvidenceType, EvidenceStatus } from '../types/index.ts';

const statusColors: Record<EvidenceStatus, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  current: 'success', expiring_soon: 'warning', expired: 'danger', missing: 'default',
};

const evidenceTypes: EvidenceType[] = ['screenshot', 'configuration_export', 'policy_doc', 'log_sample', 'attestation', 'report', 'ticket'];

const filtersConfig: FilterConfig[] = [
  { key: 'search', label: 'Search', type: 'search' },
  { key: 'type', label: 'Type', type: 'multi-select', options: evidenceTypes.map((t) => ({ value: t, label: t.replace(/_/g, ' ') })) },
  { key: 'status', label: 'Status', type: 'multi-select', options: [
    { value: 'current', label: 'Current' }, { value: 'expiring_soon', label: 'Expiring Soon' },
    { value: 'expired', label: 'Expired' }, { value: 'missing', label: 'Missing' },
  ]},
  { key: 'owner', label: 'Owner', type: 'select', options: [] },
];

export default function EvidencePage() {
  const evidence = useEntitiesStore((s) => s.evidence);
  const [view, setView] = useUrlState('view', 'table');
  const [search, setSearch] = useUrlState('q');
  const [typeFilter, setTypeFilter] = useUrlArrayState('type');
  const [statusFilter, setStatusFilter] = useUrlArrayState('status');

  const filtered = useMemo(() => {
    let result = [...evidence];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((e) => e.id.toLowerCase().includes(q) || e.name.toLowerCase().includes(q));
    }
    if (typeFilter.length > 0) result = result.filter((e) => typeFilter.includes(e.type));
    if (statusFilter.length > 0) result = result.filter((e) => statusFilter.includes(e.status));
    return result;
  }, [evidence, search, typeFilter, statusFilter]);

  // Calendar view: group by month-day of nextDue
  const calendarDays = useMemo(() => {
    const groups: Record<string, Evidence[]> = {};
    for (const item of filtered) {
      const dateKey = item.nextDue.split('T')[0] || '';
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey]!.push(item);
    }
    return groups;
  }, [filtered]);

  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

  const filterValues = { search, type: typeFilter, status: statusFilter } as Record<string, string | string[]>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Evidence</h1>

      <div className="flex items-center justify-between">
        <FilterBar
          filters={filtersConfig}
          values={filterValues}
          onChange={(k, v) => { if (k === 'search') setSearch(v as string); else if (k === 'type') setTypeFilter(v as string[]); else if (k === 'status') setStatusFilter(v as string[]); }}
          onClear={() => { setSearch(''); setTypeFilter([]); setStatusFilter([]); }}
          searchPlaceholder="Search evidence…"
        />
        <div className="flex items-center gap-1 bg-[var(--bg-surface-2)] radius-input p-0.5">
          <button onClick={() => setView('table')} className={`p-1.5 rounded-[4px] ${view === 'table' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <Table2 size={16} />
          </button>
          <button onClick={() => setView('calendar')} className={`p-1.5 rounded-[4px] ${view === 'calendar' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <CalendarDays size={16} />
          </button>
        </div>
      </div>

      {view === 'table' ? (
        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]" role="row">
                  {['Name', 'Type', 'Controls', 'Status', 'Last Collected', 'Next Due', 'Owner'].map((h) => (
                    <th key={h} className="px-3 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium text-left" role="columnheader">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((e) => (
                  <tr key={e.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--bg-surface-2)]" role="row">
                    <td className="px-3 py-2 text-[13px] text-[var(--text-primary)]">{e.name}</td>
                    <td className="px-3 py-2"><Badge size="sm">{e.type.replace(/_/g, ' ')}</Badge></td>
                    <td className="px-3 py-2">
                      <div className="flex gap-1">
                        {e.controlIds.slice(0, 2).map((cid) => (
                          <span key={cid} className="font-mono text-[11px] text-[var(--text-tertiary)]">{cid}</span>
                        ))}
                        {e.controlIds.length > 2 && <span className="text-[11px] text-[var(--text-tertiary)]">+{e.controlIds.length - 2}</span>}
                      </div>
                    </td>
                    <td className="px-3 py-2"><Badge variant={statusColors[e.status]} size="sm">{e.status.replace(/_/g, ' ')}</Badge></td>
                    <td className="px-3 py-2 text-[12px] text-[var(--text-secondary)] tabular-nums">{new Date(e.lastCollected).toLocaleDateString()}</td>
                    <td className="px-3 py-2 text-[12px] text-[var(--text-secondary)] tabular-nums">{new Date(e.nextDue).toLocaleDateString()}</td>
                    <td className="px-3 py-2"><Avatar name={e.ownerId} size="sm" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <Card>
          <h3 className="text-[13px] font-semibold text-[var(--text-primary)] mb-4">{currentMonth}</h3>
          <div className="space-y-3">
            {Object.entries(calendarDays).sort(([a], [b]) => a.localeCompare(b)).slice(0, 31).map(([date, items]) => (
              <div key={date}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-medium text-[var(--text-secondary)] tabular-nums">
                    {new Date(date + 'T00:00:00').toLocaleDateString('default', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </span>
                  <span className="text-[11px] text-[var(--text-tertiary)]">{items.length} items</span>
                </div>
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 px-2 py-1 hover:bg-[var(--bg-surface-2)] rounded-[4px]">
                    <Badge variant={statusColors[item.status]} size="sm">{item.status.replace(/_/g, ' ')}</Badge>
                    <span className="flex-1 text-[12px] text-[var(--text-primary)] truncate">{item.name}</span>
                    <Avatar name={item.ownerId} size="sm" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Card>
      )}

      {filtered.length === 0 && (
        <EmptyState title="No evidence found" description={typeFilter.length > 0 ? `No ${typeFilter.join(', ')} evidence found.` : 'No evidence items match your filters.'} />
      )}
    </div>
  );
}