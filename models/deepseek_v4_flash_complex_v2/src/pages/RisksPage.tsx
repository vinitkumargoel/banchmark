/* file: src/pages/RisksPage.tsx */

import { useState, useMemo } from 'react';
import { LayoutGrid, Table2, Plus } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { DataTable, type Column } from '../components/ui/DataTable.tsx';
import { FilterBar, type FilterConfig } from '../components/ui/FilterBar.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';
import { useUrlState, useUrlArrayState } from '../hooks/useUrlState.ts';
import { Button } from '../components/ui/Button.tsx';
import type { Risk } from '../types/index.ts';

const riskStatusColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  identified: 'info', assessed: 'warning', mitigating: 'danger', accepted: 'default', closed: 'success',
};

const filtersConfig: FilterConfig[] = [
  { key: 'search', label: 'Search', type: 'search' },
  { key: 'status', label: 'Status', type: 'multi-select', options: [
    { value: 'identified', label: 'Identified' }, { value: 'assessed', label: 'Assessed' },
    { value: 'mitigating', label: 'Mitigating' }, { value: 'accepted', label: 'Accepted' }, { value: 'closed', label: 'Closed' },
  ]},
  { key: 'owner', label: 'Owner', type: 'select', options: [] },
];

const columns: Column<Risk>[] = [
  { key: 'id', label: 'ID', sortable: true, width: '100px', render: (r) => <span className="font-mono text-[12px] text-[var(--text-secondary)]">{r.id}</span> },
  { key: 'title', label: 'Title', sortable: true, render: (r) => <span className="truncate">{r.title}</span> },
  { key: 'owner', label: 'Owner', sortable: true, width: '80px', render: (r) => <Avatar name={r.ownerId} size="sm" /> },
  { key: 'likelihood', label: 'L', sortable: true, width: '40px', render: (r) => <span className="tabular-nums">{r.likelihood}</span> },
  { key: 'impact', label: 'I', sortable: true, width: '40px', render: (r) => <span className="tabular-nums">{r.impact}</span> },
  { key: 'inherent', label: 'Score', sortable: true, width: '70px', render: (r) => <span className="tabular-nums font-medium">{r.inherentScore}</span> },
  { key: 'treatment', label: 'Treatment', sortable: true, width: '90px', render: (r) => <Badge size="sm">{r.treatment}</Badge> },
  { key: 'status', label: 'Status', sortable: true, width: '100px', render: (r) => <Badge variant={riskStatusColors[r.status]} size="sm">{r.status}</Badge> },
];

const severityColor = (score: number) => {
  if (score >= 20) return 'var(--severity-critical)';
  if (score >= 12) return 'var(--severity-high)';
  if (score >= 6) return 'var(--severity-medium)';
  return 'var(--severity-low)';
};

export default function RisksPage() {
  const risks = useEntitiesStore((s) => s.risks);
  const [view, setView] = useUrlState('view', 'table');
  const [search, setSearch] = useUrlState('q');
  const [statusFilter, setStatusFilter] = useUrlArrayState('status');
  const [heatCell, setHeatCell] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = [...risks];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((r) => r.id.toLowerCase().includes(q) || r.title.toLowerCase().includes(q));
    }
    if (statusFilter.length > 0) result = result.filter((r) => statusFilter.includes(r.status));
    if (heatCell) {
      const [l, i] = heatCell.split('x').map(Number);
      result = result.filter((r) => r.likelihood === l && r.impact === i);
    }
    return result;
  }, [risks, search, statusFilter, heatCell]);

  const heatMap = useMemo(() => {
    const grid: number[][] = Array.from({ length: 5 }, () => Array(5).fill(0));
    for (const r of risks) {
      grid[r.likelihood - 1]![r.impact - 1]!++;
    }
    return grid;
  }, [risks]);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Risks</h1>
        <Button><Plus size={14} /> New risk</Button>
      </div>

      <div className="flex items-center justify-between">
        <FilterBar
          filters={filtersConfig}
          values={{ search, status: statusFilter } as Record<string, string | string[]>}
          onChange={(k, v) => { if (k === 'search') setSearch(v as string); else if (k === 'status') setStatusFilter(v as string[]); }}
          onClear={() => { setSearch(''); setStatusFilter([]); setHeatCell(null); }}
          searchPlaceholder="Search risks…"
        />
        <div className="flex items-center gap-1 bg-[var(--bg-surface-2)] radius-input p-0.5">
          <button onClick={() => setView('table')} className={`p-1.5 rounded-[4px] ${view === 'table' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <Table2 size={16} />
          </button>
          <button onClick={() => setView('heatmap')} className={`p-1.5 rounded-[4px] ${view === 'heatmap' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <LayoutGrid size={16} />
          </button>
        </div>
      </div>

      {view === 'heatmap' && (
        <Card>
          <h3 className="text-[13px] font-semibold text-[var(--text-primary)] mb-3">Risk Heat Map</h3>
          <div className="inline-block">
            <div className="flex items-end gap-1 mb-1">
              <div className="w-8" />
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-16 text-center text-[10px] text-[var(--text-tertiary)]">Impact {i}</div>
              ))}
            </div>
            {[5, 4, 3, 2, 1].map((l) => (
              <div key={l} className="flex items-center gap-1 mb-1">
                <div className="w-8 text-[10px] text-[var(--text-tertiary)]">{l === 5 ? 'Likelihood' : ''}</div>
                {[1, 2, 3, 4, 5].map((i) => {
                  const count = heatMap[l - 1]![i - 1]!;
                  const score = l * i;
                  const cellKey = `${l}x${i}`;
                  const isActive = heatCell === cellKey;
                  return (
                    <button
                      key={cellKey}
                      onClick={() => setHeatCell(isActive ? null : cellKey)}
                      className="w-16 h-12 rounded-[4px] flex items-center justify-center text-[13px] font-bold text-white transition-all"
                      style={{
                        backgroundColor: count > 0 ? severityColor(score) : 'var(--bg-surface-2)',
                        opacity: count > 0 ? (isActive ? 1 : 0.8) : 0.4,
                      }}
                    >
                      {count > 0 ? count : ''}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[var(--text-tertiary)] mt-2">Click a cell to filter the table to that cell.</p>
        </Card>
      )}

      <DataTable
        columns={columns}
        data={filtered}
        rowKey={(r) => r.id}
      />

      {filtered.length === 0 && (
        <EmptyState title="No risks found" description="Try adjusting your filters." />
      )}
    </div>
  );
}