import { useEntitiesStore } from '../stores/useEntitiesStore';
import { useUrlState } from '../hooks/useUrlState';
import { DataTable, type Column } from '../components/ui/DataTable';
import { FilterBar } from '../components/ui/FilterBar';
import { StatusBadge } from '../components/grc/StatusBadge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { Badge } from '../components/ui/Badge';
import type { Audit } from '../types';
import { format } from 'date-fns';

export default function Audits() {
  const audits = useEntitiesStore((s) => s.audits);
  const people = useEntitiesStore((s) => s.people);
  const [search, setSearch] = useUrlState<string>({ param: 'q', defaultValue: '' });

  const columns: Column<Audit>[] = [
    {
      id: 'name',
      header: 'Audit',
      sortable: true,
      render: (a) => <span className="font-medium text-[var(--text-primary)]">{a.name}</span>,
    },
    {
      id: 'framework',
      header: 'Framework',
      width: '100px',
      render: (a) => <Badge variant="outline">{a.framework.toUpperCase()}</Badge>,
    },
    {
      id: 'state',
      header: 'State',
      width: '120px',
      render: (a) => <StatusBadge status={a.state} />,
    },
    {
      id: 'owner',
      header: 'Owner',
      width: '120px',
      render: (a) => {
        const owner = people.find((p) => p.id === a.ownerId);
        return owner ? (
          <div className="flex items-center gap-1.5">
            <Avatar name={owner.name} size="sm" />
            <span className="text-[var(--text-secondary)] truncate">{owner.name.split(' ')[0]}</span>
          </div>
        ) : null;
      },
    },
    {
      id: 'findings',
      header: 'Findings',
      width: '80px',
      render: (a) => (
        <span className={`tabular-nums ${a.openFindings > 0 ? 'text-[var(--danger-fg)] font-medium' : 'text-[var(--text-secondary)]'}`}>
          {a.openFindings}
        </span>
      ),
    },
    {
      id: 'evidence',
      header: 'Evidence',
      width: '120px',
      render: (a) => <Progress value={a.evidenceRequestCompletion} size="sm" showLabel />,
    },
    {
      id: 'nextMilestone',
      header: 'Next Milestone',
      width: '140px',
      render: (a) => (
        <div>
          <div className="text-[12px] text-[var(--text-primary)]">{a.nextMilestone}</div>
          <div className="text-[11px] text-[var(--text-tertiary)]">
            {format(new Date(a.nextMilestoneDate), 'MMM d, yyyy')}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Audits</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{audits.length} audits</p>
        </div>
      </div>

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search audits…"
        filters={[]}
        onFilterRemove={() => {}}
      />

      <div className="mt-4">
        <DataTable
          columns={columns}
          data={audits}
          keyExtractor={(a) => a.id}
          emptyMessage="No audits found"
        />
      </div>
    </div>
  );
}
