import { useMemo, useState } from 'react';
import { FilterBar } from '@/components/composites/FilterBar';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { EvidenceStatusBadge } from '@/components/grc/Tokens';
import { Avatar } from '@/components/ui/Avatar';
import { EmptyState } from '@/components/ui/EmptyState';

function CalendarCell({ children }: { children: React.ReactNode }) {
  return <div className="mb-1 rounded border border-[var(--border)] bg-[var(--bg-surface)] p-1 text-xs">{children}</div>;
}

export function EvidencePage() {
  const evidence = useEntitiesStore(useShallow((state) => Object.values(state.evidence)));
  const controls = useEntitiesStore((state) => state.controls);
  const people = useEntitiesStore((state) => state.people);
  const [view, setView] = useState<'table' | 'calendar'>('table');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ status: '', owner: '', framework: '' });

  const filtered = useMemo(() => {
    return evidence.filter((entry) => {
      if (search && !entry.name.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      if (filters.status && entry.status !== filters.status) {
        return false;
      }
      if (filters.owner && entry.ownerId !== filters.owner) {
        return false;
      }
      return true;
    });
  }, [evidence, filters, search]);

  const controlsByMonth: Record<string, typeof evidence> = {};
  for (const item of filtered) {
    const key = item.nextDue?.slice(0, 7) ?? 'none';
    controlsByMonth[key] = [...(controlsByMonth[key] ?? []), item];
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Evidence</h1>
        <select value={view} onChange={(event) => setView(event.target.value as 'table' | 'calendar')}>
          <option value="table">Table</option>
          <option value="calendar">Calendar</option>
        </select>
      </div>
      <FilterBar
        searchValue={search}
        onSearch={(next) => setSearch(next)}
        chips={[
          {
            key: 'status',
            value: filters.status ? [filters.status] : [],
            options: [
              { id: 'current', label: 'Current' },
              { id: 'expiring_soon', label: 'Expiring soon' },
              { id: 'expired', label: 'Expired' },
              { id: 'missing', label: 'Missing' },
            ],
            onChange: (value) => setFilters((prev) => ({ ...prev, status: value[0] ?? '' })),
          },
          {
            key: 'owner',
            value: filters.owner ? [filters.owner] : [],
            options: Object.values(people).map((person) => ({ id: person.id, label: person.name })),
            onChange: (value) => setFilters((prev) => ({ ...prev, owner: value[0] ?? '' })),
          },
        ]}
      />
      {filtered.length === 0 ? (
        <EmptyState
          title="No evidence found"
          description="No matching evidence for this view. Try broadening status and date filters."
        />
      ) : view === 'table' ? (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-[var(--text-tertiary)]">
              <th>Name</th>
              <th>Type</th>
              <th>Controls</th>
              <th>Status</th>
              <th>Last Collected</th>
              <th>Next Due</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-t border-[var(--border)]">
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>
                  {item.controlIds.map((id) => (
                    <span key={id} className="mr-1 inline-flex rounded-sm border border-[var(--border)] px-1 text-xs">
                      {id}
                    </span>
                  ))}
                </td>
                <td><EvidenceStatusBadge status={item.status} /></td>
                <td>{item.lastCollected?.slice(0, 10)}</td>
                <td>{item.nextDue?.slice(0, 10)}</td>
                <td><Avatar name={people[item.ownerId]?.name ?? 'Unknown'} size={20} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(controlsByMonth).map(([day, items]) => (
            <div key={day}>
              <h3 className="mb-2 text-sm font-semibold">{day}</h3>
              {items.map((item) => (
                <CalendarCell key={item.id}>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-[var(--text-secondary)]">{item.source}</div>
                </CalendarCell>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
