import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { Avatar } from '@/components/ui/Avatar';

export function VendorsPage() {
  const vendors = useEntitiesStore(useShallow((state) => Object.values(state.vendors)));
  const [mode, setMode] = useState<'grid' | 'table'>('table');
  const [query, setQuery] = useState('');

  const filtered = vendors.filter((vendor) => vendor.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Vendors</h1>
        <select value={mode} onChange={(event) => setMode(event.target.value as 'grid' | 'table')}>
          <option value="table">Table</option>
          <option value="grid">Grid</option>
        </select>
      </div>
      <input
        className="h-9 w-full rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search vendors"
      />
      {mode === 'table' ? (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-[var(--text-tertiary)]">
              <th>Name</th>
              <th>Category</th>
              <th>Tier</th>
              <th>Spend</th>
              <th>Renewal</th>
              <th>Owner</th>
              <th>Questionnaire</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((vendor) => (
              <tr key={vendor.id} className="border-t border-[var(--border)]">
                <td>
                  <Link to={`/app/vendors/${vendor.id}`}>{vendor.name}</Link>
                </td>
                <td>{vendor.category}</td>
                <td>{vendor.tier}</td>
                <td>${vendor.monthlySpend.toLocaleString()}</td>
                <td>{Math.max(0, Math.floor((new Date(vendor.contractEnd).getTime() - Date.now()) / 86400000))} days</td>
                <td>{vendor.ownerId}</td>
                <td>{Math.round(vendor.questionnaireCompletion)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="grid gap-3 md:grid-cols-3">
          {filtered.map((vendor) => (
            <Link
              to={`/app/vendors/${vendor.id}`}
              key={vendor.id}
              className="rounded border border-[var(--border)] p-3"
            >
              <div className="font-semibold">{vendor.name}</div>
              <div className="text-xs text-[var(--text-secondary)]">{vendor.category} · {vendor.tier}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
