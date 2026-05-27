import { useMemo, useState } from 'react';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { format } from 'date-fns';

export function PoliciesPage() {
  const policies = useEntitiesStore(useShallow((state) => Object.values(state.policies)));
  const [selection, setSelection] = useState<string | null>(null);

  const current = useMemo(() => {
    if (!selection) {
      return null;
    }
    return policies.find((policy) => policy.id === selection) ?? null;
  }, [policies, selection]);

  const diffLines = useMemo(() => {
    if (!current || current.versions.length < 2) {
      return [];
    }
    const prev = current.versions[current.versions.length - 2]?.content?.split('\n') ?? [];
    const next = current.versions[current.versions.length - 1]?.content?.split('\n') ?? [];
    const max = Math.max(prev.length, next.length);
    return Array.from({ length: max }, (_, idx) => {
      const left = prev[idx] ?? '';
      const right = next[idx] ?? '';
      if (left === right) {
        return { left, right, type: 'same' };
      }
      if (!left) {
        return { left: '', right, type: 'add' };
      }
      if (!right) {
        return { left, right: '', type: 'remove' };
      }
      return { left, right, type: 'change' };
    });
  }, [current]);

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Policies</h1>
      <div className="grid gap-2 md:grid-cols-2">
        <aside className="border border-[var(--border)] p-2">
          {policies.map((policy) => (
            <button
              key={policy.id}
              className="mb-1 block w-full rounded border border-[var(--border)] p-2 text-left"
              onClick={() => setSelection(policy.id)}
            >
              {policy.title}
            </button>
          ))}
        </aside>
        <section>
          <h3 className="font-semibold">{current ? current.title : 'Select a policy'}</h3>
          {current ? (
            <div className="text-sm text-[var(--text-secondary)]">
              Category: {current.category} · state: {current.state}
            </div>
          ) : null}
          {current ? <ApproversList policy={current} /> : null}
          {current ? (
            <div className="mt-3">
              <div className="grid grid-cols-2 gap-2 text-xs text-[var(--text-tertiary)]">
                <span>From</span>
                <span>To</span>
              </div>
              <div className="max-h-72 overflow-auto rounded border border-[var(--border)]">
                {diffLines.map((line, index) => (
                  <div key={index} className="grid grid-cols-2 gap-2">
                    <div className={line.type === 'remove' ? 'bg-[var(--danger-bg)] text-[var(--danger-fg)]' : 'bg-[var(--bg-surface)]'}>
                      {line.left}
                    </div>
                    <div className={line.type === 'add' ? 'bg-[var(--success-bg)] text-[var(--success-fg)]' : 'bg-[var(--bg-surface)]'}>
                      {line.right}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function ApproversList({ policy }: { policy: ReturnType<typeof useEntitiesStore.getState>['policies'][string] }) {
  const people = useEntitiesStore((state) => state.people);
  return (
    <ul className="mt-2 space-y-1 text-sm">
      {policy.approvers.map((entry) => (
        <li key={entry.personId} className="rounded border border-[var(--border)] px-2 py-1">
          {people[entry.personId]?.name ?? entry.personId}: {entry.approved ? 'Approved' : 'Pending'}
        </li>
      ))}
    </ul>
  );
}
