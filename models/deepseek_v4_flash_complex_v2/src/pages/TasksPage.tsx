/* file: src/pages/TasksPage.tsx */

import { useMemo } from 'react';
import { LayoutGrid, Table2 } from 'lucide-react';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { Kanban } from '../components/ui/Kanban.tsx';
import { Card } from '../components/ui/Card.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';
import { useUrlState } from '../hooks/useUrlState.ts';
import type { TaskState } from '../types/index.ts';

const stateColumns: { id: TaskState; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'blocked', title: 'Blocked' },
  { id: 'in_review', title: 'In Review' },
  { id: 'done', title: 'Done' },
];

const priorityColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  low: 'default', medium: 'info', high: 'warning', critical: 'danger',
};

export default function TasksPage() {
  const tasks = useEntitiesStore((s) => s.tasks);
  const updateTask = useEntitiesStore((s) => s.updateTask);
  const [view, setView] = useUrlState('view', 'board');

  const kanbanColumns = useMemo(() => stateColumns.map((sc) => ({
    id: sc.id,
    title: sc.title,
    items: tasks.filter((t) => t.state === sc.id),
  })), [tasks]);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Tasks</h1>
        <div className="flex items-center gap-1 bg-[var(--bg-surface-2)] radius-input p-0.5">
          <button onClick={() => setView('board')} className={`p-1.5 rounded-[4px] ${view === 'board' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <LayoutGrid size={16} />
          </button>
          <button onClick={() => setView('table')} className={`p-1.5 rounded-[4px] ${view === 'table' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <Table2 size={16} />
          </button>
        </div>
      </div>

      {view === 'board' ? (
        <Kanban
          columns={kanbanColumns}
          renderCard={(t) => (
            <div>
              <div className="flex items-center gap-2">
                <Badge variant={priorityColors[t.priority]} size="sm">{t.priority}</Badge>
              </div>
              <p className="text-[13px] font-medium text-[var(--text-primary)] mt-1">{t.title}</p>
              <p className="text-[11px] font-mono text-[var(--text-tertiary)] mt-0.5">{t.entityId}</p>
              <div className="flex items-center justify-between mt-2">
                <Avatar name={t.assigneeId} size="sm" />
                {t.dueDate && <span className="text-[11px] text-[var(--text-tertiary)]">{new Date(t.dueDate).toLocaleDateString()}</span>}
              </div>
            </div>
          )}
          onMoveItem={(id, _from, to) => updateTask(id, { state: to as TaskState })}
          getItemId={(t) => t.id}
        />
      ) : (
        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]">
                  {['Title', 'Priority', 'State', 'Entity', 'Assignee', 'Due'].map((h) => (
                    <th key={h} className="px-3 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--bg-surface-2)]">
                    <td className="px-3 py-2 text-[13px] text-[var(--text-primary)]">{t.title}</td>
                    <td className="px-3 py-2"><Badge variant={priorityColors[t.priority]} size="sm">{t.priority}</Badge></td>
                    <td className="px-3 py-2"><Badge size="sm">{t.state.replace(/_/g, ' ')}</Badge></td>
                    <td className="px-3 py-2 font-mono text-[12px] text-[var(--text-secondary)]">{t.entityId}</td>
                    <td className="px-3 py-2"><Avatar name={t.assigneeId} size="sm" /></td>
                    <td className="px-3 py-2 text-[12px] text-[var(--text-secondary)]">{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}