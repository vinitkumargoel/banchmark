import { useMemo } from 'react';
import { format } from 'date-fns';
import { useEntitiesStore } from '../stores/useEntitiesStore';
import { useUrlState } from '../hooks/useUrlState';
import { DataTable, type Column } from '../components/ui/DataTable';
import { FilterBar } from '../components/ui/FilterBar';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import type { EvidenceStatus } from '../types';

const evidenceStatusVariant: Record<EvidenceStatus, 'success' | 'warning' | 'danger' | 'default'> = {
  current: 'success',
  expiring_soon: 'warning',
  expired: 'danger',
  missing: 'default',
};

export default function Evidence() {
  const evidence = useEntitiesStore((s) => s.evidence);
  const people = useEntitiesStore((s) => s.people);
  const controls = useEntitiesStore((s) => s.controls);
  const [search, setSearch] = useUrlState<string>({ param: 'q', defaultValue: '' });


  const filteredEvidence = useMemo(() => {
    if (!search) return evidence;
    const q = search.toLowerCase();
    return evidence.filter((e) => e.name.toLowerCase().includes(q));
  }, [evidence, search]);

  const columns: Column<typeof evidence[0]>[] = [
    {
      id: 'name',
      header: 'Name',
      sortable: true,
      render: (e) => <span className="font-medium text-[var(--text-primary)]">{e.name}</span>,
    },
    {
      id: 'controls',
      header: 'Controls',
      render: (e) => (
        <div className="flex flex-wrap gap-1">
          {e.controlIds.slice(0, 2).map((cid) => {
            const ctrl = controls.find((c) => c.id === cid);
            return ctrl ? (
              <Badge key={cid} variant="outline">{ctrl.controlId}</Badge>
            ) : null;
          })}
          {e.controlIds.length > 2 && <Badge variant="default">+{e.controlIds.length - 2}</Badge>}
        </div>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      sortable: true,
      width: '120px',
      render: (e) => <Badge variant={evidenceStatusVariant[e.status]}>{e.status.replace('_', ' ')}</Badge>,
    },
    {
      id: 'lastCollected',
      header: 'Last Collected',
      sortable: true,
      width: '120px',
      render: (e) => <span className="text-[12px] text-[var(--text-secondary)]">{format(new Date(e.lastCollected), 'MMM d, yyyy')}</span>,
    },
    {
      id: 'nextDue',
      header: 'Next Due',
      sortable: true,
      width: '120px',
      render: (e) => {
        const date = new Date(e.nextDue);
        const isPast = date < new Date();
        return (
          <span className={`text-[12px] ${isPast ? 'text-[var(--danger-fg)]' : 'text-[var(--text-secondary)]'}`}>
            {format(date, 'MMM d, yyyy')}
          </span>
        );
      },
    },
    {
      id: 'owner',
      header: 'Owner',
      width: '120px',
      render: (e) => {
        const owner = people.find((p) => p.id === e.ownerId);
        return owner ? (
          <div className="flex items-center gap-1.5">
            <Avatar name={owner.name} size="sm" />
            <span className="text-[var(--text-secondary)] truncate">{owner.name.split(' ')[0]}</span>
          </div>
        ) : null;
      },
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Evidence</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{filteredEvidence.length} items</p>
        </div>
      </div>

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search evidence…"
        filters={[]}
        onFilterRemove={() => {}}
      />

      <div className="mt-4">
        <DataTable
          columns={columns}
          data={filteredEvidence}
          keyExtractor={(e) => e.id}
          emptyMessage="No evidence items match your filters"
        />
      </div>
    </div>
  );
}
