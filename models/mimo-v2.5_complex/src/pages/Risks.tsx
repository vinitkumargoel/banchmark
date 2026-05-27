import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import { useEntitiesStore } from '../stores/useEntitiesStore';
import { useUrlState } from '../hooks/useUrlState';
import { DataTable, type Column } from '../components/ui/DataTable';
import { FilterBar } from '../components/ui/FilterBar';
import { StatusBadge } from '../components/grc/StatusBadge';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import type { Risk } from '../types';

export default function Risks() {
  const risks = useEntitiesStore((s) => s.risks);
  const people = useEntitiesStore((s) => s.people);
  const [search, setSearch] = useUrlState<string>({ param: 'q', defaultValue: '' });
  const [viewMode, setViewMode] = useState<'table' | 'heatmap'>('table');

  const filteredRisks = useMemo(() => {
    if (!search) return risks;
    const q = search.toLowerCase();
    return risks.filter((r) => r.title.toLowerCase().includes(q));
  }, [risks, search]);

  const columns: Column<Risk>[] = [
    {
      id: 'title',
      header: 'Risk',
      sortable: true,
      render: (r) => <span className="font-medium text-[var(--text-primary)]">{r.title}</span>,
    },
    {
      id: 'owner',
      header: 'Owner',
      width: '120px',
      render: (r) => {
        const owner = people.find((p) => p.id === r.ownerId);
        return owner ? (
          <div className="flex items-center gap-1.5">
            <Avatar name={owner.name} size="sm" />
            <span className="text-[var(--text-secondary)] truncate">{owner.name.split(' ')[0]}</span>
          </div>
        ) : null;
      },
    },
    {
      id: 'score',
      header: 'Score',
      sortable: true,
      width: '80px',
      render: (r) => {
        const score = r.inherentScore;
        const color = score >= 15 ? 'danger' : score >= 8 ? 'warning' : 'default';
        return <Badge variant={color}>{score}</Badge>;
      },
    },
    {
      id: 'treatment',
      header: 'Treatment',
      width: '100px',
      render: (r) => <span className="text-[var(--text-secondary)] capitalize">{r.treatment}</span>,
    },
    {
      id: 'status',
      header: 'Status',
      width: '120px',
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      id: 'nextReview',
      header: 'Next Review',
      sortable: true,
      width: '120px',
      render: (r) => (
        <span className="text-[12px] text-[var(--text-secondary)]">
          {format(new Date(r.nextReview), 'MMM d, yyyy')}
        </span>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Risks</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{filteredRisks.length} risks</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode(viewMode === 'table' ? 'heatmap' : 'table')}
            className="px-3 py-1.5 rounded-[6px] border border-[var(--border)] text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
          >
            {viewMode === 'table' ? 'Heat Map' : 'Table'}
          </button>
        </div>
      </div>

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search risks…"
        filters={[]}
        onFilterRemove={() => {}}
      />

      <div className="mt-4">
        {viewMode === 'table' ? (
          <DataTable
            columns={columns}
            data={filteredRisks}
            keyExtractor={(r) => r.id}
            emptyMessage="No risks match your filters"
          />
        ) : (
          <div className="grid grid-cols-5 gap-2 max-w-lg">
            {Array.from({ length: 25 }, (_, i) => {
              const row = Math.floor(i / 5);
              const col = i % 5;
              const count = filteredRisks.filter(
                (r) => r.likelihood === (5 - row) && r.impact === (col + 1),
              ).length;
              const severity = (5 - row) * (col + 1);
              const bg = severity >= 15 ? 'bg-[var(--danger-bg)]' : severity >= 8 ? 'bg-[var(--warning-bg)]' : 'bg-[var(--bg-surface-2)]';
              return (
                <div key={i} className={`aspect-square rounded-lg flex items-center justify-center ${bg} text-[var(--text-primary)] font-medium`}>
                  {count > 0 ? count : ''}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
