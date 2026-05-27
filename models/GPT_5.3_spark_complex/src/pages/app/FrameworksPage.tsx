import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { useUiStore } from '@/stores/ui';
import { Progress } from '@/components/ui/Progress';
import { ControlStatusBadge } from '@/components/grc/Tokens';
import { Avatar } from '@/components/ui/Avatar';

export function FrameworksPage() {
  const frameworks = useEntitiesStore(useShallow((state) => Object.values(state.frameworks)));
  const people = useEntitiesStore((state) => state.people);
  const navigate = useNavigate();

  return (
    <div className="grid gap-3">
      <h1 className="text-2xl font-semibold">Frameworks</h1>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {frameworks.map((framework) => {
          const owner = people[framework.ownerId];
          const done = framework.implemented + framework.inProgress;
          const percent = Math.round((done / framework.controlsTotal) * 100);
          return (
            <Card
              key={framework.id}
              className="cursor-pointer"
              onClick={() => navigate(`/app/frameworks/${framework.id}`)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">{framework.name}</div>
                  <div className="text-xs text-[var(--text-tertiary)]">{framework.version}</div>
                </div>
                <Avatar name={owner?.name ?? 'Unknown'} size={28} />
              </div>
              <div className="mt-3 text-xs text-[var(--text-secondary)]">
                <div>{framework.controlsTotal} controls</div>
                <Progress value={percent} />
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <span>Last assessment {framework.lastAssessment.slice(0, 10)}</span>
                <span>Next audit {framework.nextAuditDate.slice(0, 10)}</span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
