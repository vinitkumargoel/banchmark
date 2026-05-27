import { useEntitiesStore } from '../stores/useEntitiesStore';
import { Progress } from '../components/ui/Progress';
import { Avatar } from '../components/ui/Avatar';
import { format } from 'date-fns';

export default function Frameworks() {
  const frameworks = useEntitiesStore((s) => s.frameworks);
  const people = useEntitiesStore((s) => s.people);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Frameworks</h1>
      <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Compliance frameworks overview</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {frameworks.map((fw) => {
          const owner = people.find((p) => p.id === fw.ownerId);
          const pct = Math.round((fw.implementedControls / fw.totalControls) * 100);
          return (
            <div
              key={fw.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{fw.name}</h3>
                <span className="text-[11px] text-[var(--text-tertiary)]">{fw.version}</span>
              </div>
              <div className="text-[13px] text-[var(--text-secondary)] mb-3">
                {fw.totalControls} controls · {pct}% implemented
              </div>
              <Progress value={pct} className="mb-3" />
              <div className="flex items-center justify-between text-[12px]">
                <div className="flex items-center gap-1.5">
                  {owner && <Avatar name={owner.name} size="sm" />}
                  <span className="text-[var(--text-tertiary)]">{owner?.name}</span>
                </div>
                <span className="text-[var(--text-tertiary)]">
                  Next audit: {format(new Date(fw.nextAuditDate), 'MMM d, yyyy')}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
