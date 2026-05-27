import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { Kanban } from '@/components/composites/Kanban';
import { EmptyState } from '@/components/ui/EmptyState';
import { Avatar } from '@/components/ui/Avatar';

const states = ['scoping', 'fieldwork', 'remediation', 'issued', 'closed'];

export function AuditsPage() {
  const audits = useEntitiesStore(useShallow((state) => Object.values(state.audits)));
  const [stateFilter, setStateFilter] = useState('all');

  const filtered = audits.filter((audit) => stateFilter === 'all' || audit.state === stateFilter);
  const grouped = [
    ...states
      .filter((state) => stateFilter === 'all' || state === stateFilter)
      .map((state) => ({
        id: state,
        title: state,
        items: filtered.filter((audit) => audit.state === state),
      })),
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Audits</h1>
        <select value={stateFilter} onChange={(event) => setStateFilter(event.target.value)}>
          <option value="all">All states</option>
          {states.map((entry) => (
            <option key={entry} value={entry}>{entry}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-2 md:grid-cols-5">
        {filtered.length ? null : <EmptyState title="No audits" description="No audits match filters" />}
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-[var(--text-tertiary)]">
            <th>Name</th>
            <th>Framework</th>
            <th>State</th>
            <th>Owner</th>
            <th>Open findings</th>
            <th>Requested evidence</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((audit) => (
            <tr key={audit.id} className="border-t border-[var(--border)]">
              <td><Link to={`/app/audits/${audit.id}`}>{audit.name}</Link></td>
              <td>{audit.framework}</td>
              <td>{audit.state}</td>
              <td>{audit.internalOwnerId}</td>
              <td>{audit.findingStats.openFindings}</td>
              <td>{audit.findingStats.evidenceCompletionPercent}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
