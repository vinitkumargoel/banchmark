/* file: src/pages/VendorsPage.tsx */

import { useMemo } from 'react';
import { LayoutGrid, Table2, Plus } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { Progress } from '../components/ui/Progress.tsx';
import { Button } from '../components/ui/Button.tsx';
import { FilterBar, type FilterConfig } from '../components/ui/FilterBar.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';
import { useUrlState, useUrlArrayState } from '../hooks/useUrlState.ts';

const tierColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  critical: 'danger', high: 'warning', medium: 'info', low: 'default',
};

const filtersConfig: FilterConfig[] = [
  { key: 'tier', label: 'Tier', type: 'multi-select', options: [
    { value: 'critical', label: 'Critical' }, { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' },
  ]},
  { key: 'owner', label: 'Owner', type: 'select', options: [] },
];

export default function VendorsPage() {
  const vendors = useEntitiesStore((s) => s.vendors);
  const [view, setView] = useUrlState('view', 'table');
  const [tierFilter, setTierFilter] = useUrlArrayState('tier');

  const filtered = useMemo(() => {
    let result = [...vendors];
    if (tierFilter.length > 0) result = result.filter((v) => tierFilter.includes(v.tier));
    return result;
  }, [vendors, tierFilter]);

  const renewalsIn30d = (end: string) => {
    const diff = new Date(end).getTime() - Date.now();
    const days = Math.round(diff / 86400000);
    return days;
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Vendors</h1>
        <Button><Plus size={14} /> New vendor</Button>
      </div>

      <div className="flex items-center justify-between">
        <FilterBar
          filters={filtersConfig}
          values={{ tier: tierFilter } as Record<string, string | string[]>}
          onChange={(k, v) => { if (k === 'tier') setTierFilter(v as string[]); }}
          onClear={() => setTierFilter([])}
        />
        <div className="flex items-center gap-1 bg-[var(--bg-surface-2)] radius-input p-0.5">
          <button onClick={() => setView('table')} className={`p-1.5 rounded-[4px] ${view === 'table' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <Table2 size={16} />
          </button>
          <button onClick={() => setView('grid')} className={`p-1.5 rounded-[4px] ${view === 'grid' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <LayoutGrid size={16} />
          </button>
        </div>
      </div>

      {view === 'table' ? (
        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]" role="row">
                  {['Name', 'Category', 'Tier', 'Monthly Spend', 'Contract Renewal', 'Owner', 'Questionnaire'].map((h) => (
                    <th key={h} className="px-3 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((v) => {
                  const days = renewalsIn30d(v.contractEnd);
                  return (
                    <tr key={v.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--bg-surface-2)]">
                      <td className="px-3 py-2 text-[13px] font-medium text-[var(--text-primary)]">{v.name}</td>
                      <td className="px-3 py-2 text-[12px] text-[var(--text-secondary)]">{v.category}</td>
                      <td className="px-3 py-2"><Badge variant={tierColors[v.tier]} size="sm">{v.tier}</Badge></td>
                      <td className="px-3 py-2 text-[13px] tabular-nums">${v.monthlySpend.toLocaleString()}</td>
                      <td className="px-3 py-2">
                        <span className={`text-[12px] tabular-nums ${days <= 30 ? 'text-[var(--warning-fg)] font-medium' : 'text-[var(--text-secondary)]'}`}>
                          {days <= 0 ? 'Expired' : `Renews in ${days}d`}
                        </span>
                      </td>
                      <td className="px-3 py-2"><Avatar name={v.ownerId} size="sm" /></td>
                      <td className="px-3 py-2 w-32">
                        <div className="flex items-center gap-2">
                          <Progress value={v.questionnaireCompletion} max={100} size="sm" />
                          <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">{v.questionnaireCompletion}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((v) => {
            const days = renewalsIn30d(v.contractEnd);
            return (
              <Card key={v.id}>
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant={tierColors[v.tier]} size="sm">{v.tier}</Badge>
                  <span className="text-[14px] font-semibold text-[var(--text-primary)]">{v.name}</span>
                </div>
                <div className="space-y-1.5 text-[12px] text-[var(--text-secondary)]">
                  <div className="flex justify-between">
                    <span>Category</span><span className="text-[var(--text-primary)]">{v.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly</span><span className="text-[var(--text-primary)] tabular-nums">${v.monthlySpend.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Renewal</span>
                    <span className={`tabular-nums ${days <= 30 ? 'text-[var(--warning-fg)]' : 'text-[var(--text-primary)]'}`}>
                      {days <= 0 ? 'Expired' : `${days}d`}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border-subtle)]">
                  <Avatar name={v.ownerId} size="sm" />
                  <div className="flex items-center gap-2">
                    <Progress value={v.questionnaireCompletion} max={100} size="sm" className="w-16" />
                    <span className="text-[11px] text-[var(--text-tertiary)]">{v.questionnaireCompletion}%</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {filtered.length === 0 && <EmptyState title="No vendors found" />}
    </div>
  );
}