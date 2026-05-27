import { useMemo } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useEntitiesStore } from '../stores/useEntitiesStore';
import { useUrlState } from '../hooks/useUrlState';
import { DataTable, type Column } from '../components/ui/DataTable';
import { FilterBar } from '../components/ui/FilterBar';
import { StatusBadge } from '../components/grc/StatusBadge';
import { SeverityDot } from '../components/grc/SeverityDot';
import { Avatar } from '../components/ui/Avatar';
import type { Incident } from '../types';

export default function Incidents() {
  const incidents = useEntitiesStore((s) => s.incidents);
  const people = useEntitiesStore((s) => s.people);
  const [search, setSearch] = useUrlState<string>({ param: 'q', defaultValue: '' });

  const filteredIncidents = useMemo(() => {
    if (!search) return incidents;
    const q = search.toLowerCase();
    return incidents.filter((i) => i.title.toLowerCase().includes(q));
  }, [incidents, search]);

  const columns: Column<Incident>[] = [
    {
      id: 'severity',
      header: '',
      width: '30px',
      render: (i) => <SeverityDot severity={i.severity} />,
    },
    {
      id: 'title',
      header: 'Incident',
      sortable: true,
      render: (i) => (
        <div>
          <div className="font-medium text-[var(--text-primary)]">{i.title}</div>
          <div className="text-[11px] text-[var(--text-tertiary)]">{i.severity.toUpperCase()}</div>
        </div>
      ),
    },
    {
      id: 'state',
      header: 'State',
      width: '120px',
      render: (i) => <StatusBadge status={i.state} />,
    },
    {
      id: 'owner',
      header: 'Owner',
      width: '120px',
      render: (i) => {
        const owner = people.find((p) => p.id === i.ownerId);
        return owner ? (
          <div className="flex items-center gap-1.5">
            <Avatar name={owner.name} size="sm" />
            <span className="text-[var(--text-secondary)] truncate">{owner.name.split(' ')[0]}</span>
          </div>
        ) : null;
      },
    },
    {
      id: 'detectedAt',
      header: 'Detected',
      sortable: true,
      width: '120px',
      render: (i) => (
        <span className="text-[12px] text-[var(--text-secondary)]">
          {formatDistanceToNow(new Date(i.detectedAt), { addSuffix: true })}
        </span>
      ),
    },
    {
      id: 'timeToMitigate',
      header: 'TTM',
      width: '80px',
      render: (i) => (
        <span className="text-[12px] text-[var(--text-secondary)] tabular-nums">
          {i.timeToMitigate ? `${i.timeToMitigate}m` : '—'}
        </span>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Incidents</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{filteredIncidents.length} incidents</p>
        </div>
      </div>

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search incidents…"
        filters={[]}
        onFilterRemove={() => {}}
      />

      <div className="mt-4">
        <DataTable
          columns={columns}
          data={filteredIncidents}
          keyExtractor={(i) => i.id}
          emptyMessage="No incidents found"
        />
      </div>
    </div>
  );
}
