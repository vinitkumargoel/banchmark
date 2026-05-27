import { useEntitiesStore } from '../stores/useEntitiesStore';
import { useUrlState } from '../hooks/useUrlState';
import { DataTable, type Column } from '../components/ui/DataTable';
import { FilterBar } from '../components/ui/FilterBar';
import { StatusBadge } from '../components/grc/StatusBadge';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import type { Policy } from '../types';
import { format } from 'date-fns';

export default function Policies() {
  const policies = useEntitiesStore((s) => s.policies);
  const people = useEntitiesStore((s) => s.people);
  const [search, setSearch] = useUrlState<string>({ param: 'q', defaultValue: '' });

  const columns: Column<Policy>[] = [
    {
      id: 'name',
      header: 'Policy',
      sortable: true,
      render: (p) => <span className="font-medium text-[var(--text-primary)]">{p.name}</span>,
    },
    {
      id: 'category',
      header: 'Category',
      width: '120px',
      render: (p) => <Badge variant="outline">{p.category}</Badge>,
    },
    {
      id: 'state',
      header: 'Status',
      width: '120px',
      render: (p) => <StatusBadge status={p.state} />,
    },
    {
      id: 'owner',
      header: 'Owner',
      width: '120px',
      render: (p) => {
        const owner = people.find((pe) => pe.id === p.ownerId);
        return owner ? (
          <div className="flex items-center gap-1.5">
            <Avatar name={owner.name} size="sm" />
            <span className="text-[var(--text-secondary)] truncate">{owner.name.split(' ')[0]}</span>
          </div>
        ) : null;
      },
    },
    {
      id: 'versions',
      header: 'Versions',
      width: '80px',
      render: (p) => <span className="text-[var(--text-secondary)] tabular-nums">{p.versions.length}</span>,
    },
    {
      id: 'updatedAt',
      header: 'Last Updated',
      sortable: true,
      width: '120px',
      render: (p) => (
        <span className="text-[12px] text-[var(--text-secondary)]">
          {format(new Date(p.updatedAt), 'MMM d, yyyy')}
        </span>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Policies</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{policies.length} policies</p>
        </div>
      </div>

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search policies…"
        filters={[]}
        onFilterRemove={() => {}}
      />

      <div className="mt-4">
        <DataTable
          columns={columns}
          data={policies}
          keyExtractor={(p) => p.id}
          emptyMessage="No policies found"
        />
      </div>
    </div>
  );
}
