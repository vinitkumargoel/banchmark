import { useMemo } from 'react';
import { format } from 'date-fns';
import { useEntitiesStore } from '../stores/useEntitiesStore';
import { useUrlState } from '../hooks/useUrlState';
import { Kanban } from '../components/ui/Kanban';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import type { TaskState } from '../types';

const priorityVariant: Record<string, 'danger' | 'warning' | 'info' | 'default'> = {
  critical: 'danger',
  high: 'warning',
  medium: 'info',
  low: 'default',
};

const kanbanColumns: { id: TaskState; label: string }[] = [
  { id: 'todo', label: 'To Do' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'blocked', label: 'Blocked' },
  { id: 'in_review', label: 'In Review' },
  { id: 'done', label: 'Done' },
];

export default function Tasks() {
  const tasks = useEntitiesStore((s) => s.tasks);
  const people = useEntitiesStore((s) => s.people);
  const updateTask = useEntitiesStore((s) => s.updateTask);
  const [search, setSearch] = useUrlState<string>({ param: 'q', defaultValue: '' });

  const filteredTasks = useMemo(() => {
    if (!search) return tasks;
    const q = search.toLowerCase();
    return tasks.filter((t) => t.title.toLowerCase().includes(q));
  }, [tasks, search]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Tasks</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{filteredTasks.length} tasks</p>
        </div>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks…"
          className="h-8 w-full max-w-sm rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--focus-ring)]"
        />
      </div>

      <Kanban
        columns={kanbanColumns.map((col) => ({
          id: col.id,
          label: col.label,
          items: filteredTasks.filter((t) => t.state === col.id),
        }))}
        keyExtractor={(t) => t.id}
        renderItem={(t) => {
          const assignee = people.find((p) => p.id === t.assigneeId);
          return (
            <div>
              <div className="text-[13px] font-medium text-[var(--text-primary)] mb-2">{t.title}</div>
              <div className="flex items-center justify-between">
                <Badge variant={priorityVariant[t.priority] ?? 'default'}>{t.priority}</Badge>
                {assignee && <Avatar name={assignee.name} size="sm" />}
              </div>
              <div className="text-[11px] text-[var(--text-tertiary)] mt-2">
                Due: {format(new Date(t.dueDate), 'MMM d')}
              </div>
            </div>
          );
        }}
        onDragEnd={(itemId, _from, to) => {
          updateTask(itemId, { state: to as TaskState });
        }}
      />
    </div>
  );
}
