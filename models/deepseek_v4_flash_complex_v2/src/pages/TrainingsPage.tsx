/* file: src/pages/TrainingsPage.tsx */

import { useState } from 'react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { Progress } from '../components/ui/Progress.tsx';
import { Drawer } from '../components/ui/Drawer.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';

export default function TrainingsPage() {
  const trainings = useEntitiesStore((s) => s.trainings);
  const people = useEntitiesStore((s) => s.people);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = trainings.find((t) => t.id === selectedId);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Trainings</h1>
      <div className="space-y-2">
        {trainings.map((t) => (
          <Card key={t.id} className="cursor-pointer hover:border-[var(--border-strong)] transition-colors" onClick={() => setSelectedId(t.id)}>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="text-[13px] font-medium text-[var(--text-primary)]">{t.title}</div>
                <div className="text-[11px] text-[var(--text-tertiary)] mt-0.5">{t.description}</div>
              </div>
              <div className="flex items-center gap-3">
                <Progress value={t.completionRate} max={100} variant={t.completionRate >= 80 ? 'success' : t.completionRate >= 50 ? 'warning' : 'danger'} className="w-20" />
                <span className="text-[12px] font-medium tabular-nums text-[var(--text-secondary)]">{t.completionRate}%</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Drawer open={!!selectedId} onClose={() => setSelectedId(null)} title={selected?.title}>
        {selected && (
          <div className="space-y-3">
            {selected.assignments.slice(0, 20).map((a) => {
              const person = people.find((p) => p.id === a.personId);
              return (
                <div key={a.personId} className="flex items-center gap-2">
                  <Avatar name={person?.name || a.personId} size="sm" />
                  <div className="flex-1">
                    <div className="text-[12px] text-[var(--text-primary)]">{person?.name || a.personId}</div>
                    <div className="text-[11px] text-[var(--text-tertiary)]">
                      {a.completed ? `Completed ${a.completedAt ? new Date(a.completedAt).toLocaleDateString() : ''} ${a.score ? `· Score: ${a.score}` : ''}` : 'Not completed'}
                    </div>
                  </div>
                  <Badge size="sm" variant={a.completed ? 'success' : 'default'}>{a.completed ? 'Done' : 'Pending'}</Badge>
                </div>
              );
            })}
          </div>
        )}
      </Drawer>
    </div>
  );
}