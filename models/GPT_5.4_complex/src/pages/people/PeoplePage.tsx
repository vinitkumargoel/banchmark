import { useState } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

export default function PeoplePage() {
  const people = Object.values(useEntitiesStore((state) => state.people));
  const controls = Object.values(useEntitiesStore((state) => state.controls));
  const tasks = Object.values(useEntitiesStore((state) => state.tasks));
  const [openId, setOpenId] = useState<string>();
  const person = openId ? useEntitiesStore.getState().people[openId] : undefined;
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title="People" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {people.map((personItem) => (
          <button key={personItem.id} type="button" onClick={() => setOpenId(personItem.id)} className="text-left">
            <Card className="grid gap-3 hover:bg-[var(--bg-surface-2)]">
              <div className="flex items-center gap-3">
                <Avatar name={personItem.name} size={36} />
                <div>
                  <div className="text-base font-semibold">{personItem.name}</div>
                  <div className="text-sm text-[var(--text-secondary)]">{personItem.role}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><div className="label">Department</div><div>{personItem.department}</div></div>
                <div><div className="label">Open tasks</div><div>{tasks.filter((task) => task.assigneeId === personItem.id && task.state !== "done").length}</div></div>
                <div><div className="label">Assigned controls</div><div>{controls.filter((control) => control.ownerId === personItem.id).length}</div></div>
              </div>
            </Card>
          </button>
        ))}
      </div>
      <Drawer open={Boolean(person)} onClose={() => setOpenId(undefined)} title={person?.name ?? ""}>
        <div className="grid gap-2">
          {tasks.filter((task) => task.assigneeId === person?.id).map((task) => <div key={task.id} className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2">{task.title} · {task.state}</div>)}
        </div>
      </Drawer>
    </div>
  );
}
