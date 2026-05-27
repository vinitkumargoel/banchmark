import { useEntitiesStore } from '../stores/useEntitiesStore';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';

export default function People() {
  const people = useEntitiesStore((s) => s.people);
  const tasks = useEntitiesStore((s) => s.tasks);
  const controls = useEntitiesStore((s) => s.controls);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">People</h1>
      <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{people.length} team members</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
        {people.map((person) => {
          const assignedTasks = tasks.filter((t) => t.assigneeId === person.id && t.state !== 'done').length;
          const assignedControls = controls.filter((c) => c.ownerId === person.id).length;

          return (
            <div
              key={person.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <Avatar name={person.name} size="lg" />
                <div>
                  <div className="text-[14px] font-medium text-[var(--text-primary)]">
                    {person.name}
                    {person.isCurrentUser && (
                      <Badge variant="info" className="ml-2">You</Badge>
                    )}
                  </div>
                  <div className="text-[12px] text-[var(--text-tertiary)]">{person.role}</div>
                </div>
              </div>
              <div className="text-[12px] text-[var(--text-secondary)] capitalize">{person.department}</div>
              <div className="flex gap-3 mt-3 text-[12px]">
                <div>
                  <span className="text-[var(--text-tertiary)]">Controls: </span>
                  <span className="font-medium text-[var(--text-primary)] tabular-nums">{assignedControls}</span>
                </div>
                <div>
                  <span className="text-[var(--text-tertiary)]">Tasks: </span>
                  <span className="font-medium text-[var(--text-primary)] tabular-nums">{assignedTasks}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
