// file: src/pages/people/PeoplePage.tsx
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Card } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";

export default function PeoplePage() {
  const people = useEntitiesStore((s) => s.people);
  const tasks = useEntitiesStore((s) => s.tasks);
  const controls = useEntitiesStore((s) => s.controls);

  return (
    <div className="p-6">
      <h1 className="text-[24px] font-semibold text-text-primary mb-6">People</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {people.map((p) => {
          const assignedTasks = tasks.filter((t) => t.assigneeId === p.id && t.status !== "done").length;
          const assignedControls = controls.filter((c) => c.ownerId === p.id).length;
          return (
            <Card key={p.id} className="flex flex-col items-center text-center p-4">
              <Avatar name={p.name} size="lg" className="mb-2" />
              <div className="text-[14px] font-semibold text-text-primary">{p.name}</div>
              <div className="text-[12px] text-text-secondary">{p.role}</div>
              <div className="text-[11px] text-text-tertiary">{p.department}</div>
              <div className="flex gap-2 mt-2">
                <Badge variant="default" className="text-[10px]">{assignedControls} controls</Badge>
                <Badge variant={assignedTasks > 5 ? "warning" : "default"} className="text-[10px]">{assignedTasks} open tasks</Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
