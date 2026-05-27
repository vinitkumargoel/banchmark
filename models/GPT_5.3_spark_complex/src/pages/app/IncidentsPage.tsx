import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { FilterBar } from '@/components/composites/FilterBar';
import { useDebounce } from '@/hooks/useDebounce';

export function IncidentsPage() {
  const incidents = useEntitiesStore(useShallow((state) => Object.values(state.incidents)));
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'table' | 'timeline'>('table');
  const debounced = useDebounce(search, 150);

  const filtered = incidents.filter((incident) =>
    !debounced ? true : incident.title.toLowerCase().includes(debounced.toLowerCase()),
  );

  const grouped = useMemo(() => {
    const out: Record<string, typeof incidents> = {};
    for (const incident of incidents) {
      const day = incident.detectedAt.slice(0, 10);
      out[day] = [...(out[day] ?? []), incident];
    }
    return out;
  }, [incidents]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Incidents</h1>
        <select value={view} onChange={(event) => setView(event.target.value as 'table' | 'timeline')}>
          <option value="table">Table</option>
          <option value="timeline">Timeline</option>
        </select>
      </div>
      <FilterBar
        searchValue={search}
        onSearch={setSearch}
        chips={[
          {
            key: 'state',
            value: [],
            options: [
              { id: 'open', label: 'Open' },
              { id: 'investigating', label: 'Investigating' },
              { id: 'mitigated', label: 'Mitigated' },
              { id: 'resolved', label: 'Resolved' },
              { id: 'closed', label: 'Closed' },
            ],
            onChange: () => undefined,
          },
        ]}
      />

      {view === 'table' ? (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-[var(--text-tertiary)]">
              <th>ID</th>
              <th>Title</th>
              <th>Severity</th>
              <th>State</th>
              <th>Detected</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((incident) => (
              <tr key={incident.id} className="border-t border-[var(--border)]">
                <td><Link to={`/app/incidents/${incident.id}`}>{incident.id}</Link></td>
                <td>{incident.title}</td>
                <td>{incident.severity}</td>
                <td>{incident.state}</td>
                <td>{incident.detectedAt}</td>
                <td>{incident.ownerId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="space-y-4">
          {Object.entries(grouped).map(([day, values]) => (
            <section key={day}>
              <h3 className="mb-2 font-semibold">{day}</h3>
              <div className="space-y-1">
                {values.map((item) => (
                  <div key={item.id} className="rounded border border-[var(--border)] p-2 text-sm">
                    <div className="font-mono">{item.id}</div>
                    <div>{item.title}</div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
