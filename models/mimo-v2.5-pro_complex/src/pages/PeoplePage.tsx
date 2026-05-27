import { useMemo } from "react";
import { Users } from "lucide-react";
import { usePeople, useControls, useTasks } from "../stores/entities-store";
import { Card } from "../components/ui/Card";
import { Avatar } from "../components/ui/Avatar";
import { EmptyState } from "../components/ui/EmptyState";

export default function PeoplePage() {
  const peopleRecord = usePeople();
  const controlsRecord = useControls();
  const tasksRecord = useTasks();

  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);
  const controls = useMemo(() => Object.values(controlsRecord), [controlsRecord]);
  const tasks = useMemo(() => Object.values(tasksRecord), [tasksRecord]);

  const stats = useMemo(() => {
    const map: Record<string, { controlCount: number; openTaskCount: number }> = {};
    for (const p of people) {
      map[p.id] = {
        controlCount: controls.filter((c) => c.ownerId === p.id).length,
        openTaskCount: tasks.filter((t) => t.assigneeId === p.id && t.state !== "done").length,
      };
    }
    return map;
  }, [people, controls, tasks]);

  if (people.length === 0) {
    return <div className="p-6"><EmptyState icon={Users} title="No people found" description="Add team members to get started." /></div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">People</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {people.map((person) => (
          <Card key={person.id} className="hover:border-[var(--border)] transition-colors cursor-pointer">
            <div className="flex items-center gap-3 mb-3"><Avatar name={person.name} size="lg" /><div className="min-w-0"><p className="text-sm font-semibold text-[var(--text-primary)] truncate">{person.name}</p><p className="text-xs text-[var(--text-tertiary)] truncate">{person.role}</p></div></div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs"><span className="text-[var(--text-tertiary)]">Department</span><span className="text-[var(--text-secondary)]">{person.department}</span></div>
              <div className="flex justify-between text-xs"><span className="text-[var(--text-tertiary)]">Assigned Controls</span><span className="tabular-nums font-medium text-[var(--text-primary)]">{stats[person.id]?.controlCount ?? 0}</span></div>
              <div className="flex justify-between text-xs"><span className="text-[var(--text-tertiary)]">Open Tasks</span><span className="tabular-nums font-medium text-[var(--text-primary)]">{stats[person.id]?.openTaskCount ?? 0}</span></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
