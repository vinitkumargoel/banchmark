/* file: src/pages/PeoplePage.tsx */

import { useState } from 'react';
import { Card } from '../components/ui/Card.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Drawer } from '../components/ui/Drawer.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';

export default function PeoplePage() {
  const people = useEntitiesStore((s) => s.people);
  const tasks = useEntitiesStore((s) => s.tasks);
  const controls = useEntitiesStore((s) => s.controls);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = people.find((p) => p.id === selectedId);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">People</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {people.map((p) => {
          const assignedControls = controls.filter((c) => c.ownerId === p.id).length;
          const openTasks = tasks.filter((t) => t.assigneeId === p.id && t.state !== 'done').length;
          return (
            <Card key={p.id} className="cursor-pointer hover:border-[var(--border-strong)] transition-colors" onClick={() => setSelectedId(p.id)}>
              <div className="flex items-center gap-3">
                <Avatar name={p.name} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-[var(--text-primary)] truncate">{p.name}</div>
                  <div className="text-[11px] text-[var(--text-tertiary)] truncate">{p.role}</div>
                </div>
                {p.isCurrentUser && <Badge size="sm" variant="info">You</Badge>}
              </div>
              <div className="flex items-center gap-3 mt-3 text-[11px] text-[var(--text-secondary)]">
                <span>{assignedControls} controls</span>
                <span>{openTasks} tasks</span>
              </div>
            </Card>
          );
        })}
      </div>

      <Drawer open={!!selectedId} onClose={() => setSelectedId(null)} title={selected?.name}>
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar name={selected.name} size="lg" />
              <div>
                <div className="text-[14px] font-semibold text-[var(--text-primary)]">{selected.name}</div>
                <div className="text-[12px] text-[var(--text-secondary)]">{selected.role} · {selected.department}</div>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium mb-2">Assigned Controls</h4>
              <div className="space-y-1">
                {controls.filter((c) => c.ownerId === selected.id).slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center gap-2 text-[12px] text-[var(--text-primary)]">
                    <span className="font-mono text-[var(--text-secondary)]">{c.id}</span>
                    <span className="truncate">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium mb-2">Open Tasks</h4>
              <div className="space-y-1">
                {tasks.filter((t) => t.assigneeId === selected.id && t.state !== 'done').slice(0, 5).map((t) => (
                  <div key={t.id} className="flex items-center gap-2 text-[12px] text-[var(--text-primary)]">
                    <span className="truncate">{t.title}</span>
                    <Badge size="sm">{t.state.replace(/_/g, ' ')}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}