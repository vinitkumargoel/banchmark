import { useState } from 'react';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { Kanban } from '@/components/composites/Kanban';
import { FilterBar } from '@/components/composites/FilterBar';
import { TabsBar } from '@/components/ui/Tabs';

const states: Array<'todo' | 'in_progress' | 'blocked' | 'in_review' | 'done'> = [
  'todo',
  'in_progress',
  'blocked',
  'in_review',
  'done',
];

export function TasksPage() {
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks)));
  const move = useEntitiesStore((state) => state.moveTaskColumn);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'kanban' | 'table'>('kanban');
  const [filter, setFilter] = useState({ assignee: '', priority: '', entityType: '' });

  const filtered = tasks.filter((task) => {
    if (search && !task.title.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    if (filter.assignee && task.ownerId !== filter.assignee) {
      return false;
    }
    if (filter.priority && task.priority !== filter.priority) {
      return false;
    }
    if (filter.entityType && task.entityType !== filter.entityType) {
      return false;
    }
    return true;
  });

  const columns = states.map((status) => ({ id: status, title: status, items: filtered.filter((task) => task.state === status) }));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Tasks</h1>
        <select onChange={(event) => setView(event.target.value as 'kanban' | 'table')}>
          <option value="kanban">Kanban</option>
          <option value="table">Table</option>
        </select>
      </div>
      <FilterBar
        searchValue={search}
        onSearch={setSearch}
        chips={[
          {
            key: 'assignee',
            value: filter.assignee ? [filter.assignee] : [],
            options: [{ id: 'person-01', label: 'Elena Mercer' }],
            onChange: (value) => setFilter((state) => ({ ...state, assignee: value[0] ?? '' })),
          },
          {
            key: 'priority',
            value: filter.priority ? [filter.priority] : [],
            options: [
              { id: 'low', label: 'Low' },
              { id: 'medium', label: 'Medium' },
              { id: 'high', label: 'High' },
              { id: 'critical', label: 'Critical' },
            ],
            onChange: (value) => setFilter((state) => ({ ...state, priority: value[0] ?? '' })),
          },
        ]}
      />

      {view === 'kanban' ? (
        <Kanban
          columns={columns}
          onReorder={(itemId, _, destinationId) => {
            move(itemId, destinationId as never);
          }}
          renderCard={(task) => (
            <div className="space-y-1 text-sm">
              <div className="font-semibold">{task.title}</div>
              <div>{task.entityType}:{task.linkedEntityId}</div>
              <div>{task.dueDate.slice(0, 10)} · {task.priority}</div>
            </div>
          )}
        />
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-[var(--text-tertiary)]">
              <th>Title</th>
              <th>State</th>
              <th>Priority</th>
              <th>Due</th>
              <th>Entity</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((task) => (
              <tr key={task.id} className="border-b border-[var(--border)]">
                <td>{task.title}</td>
                <td>{task.state}</td>
                <td>{task.priority}</td>
                <td>{task.dueDate.slice(0, 10)}</td>
                <td>{task.entityType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
