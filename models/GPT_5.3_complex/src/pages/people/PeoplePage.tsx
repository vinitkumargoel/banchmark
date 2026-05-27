import { useMemo } from "react";
import { useState } from "react";
import { Avatar, Card, Drawer } from "../../components/ui";
import { useEntitiesStore } from "../../stores";

export function PeoplePage() {
  const peopleMap = useEntitiesStore((state) => state.people);
  const controlsMap = useEntitiesStore((state) => state.controls);
  const tasksMap = useEntitiesStore((state) => state.tasks);
  const people = useMemo(() => Object.values(peopleMap), [peopleMap]);
  const controls = useMemo(() => Object.values(controlsMap), [controlsMap]);
  const tasks = useMemo(() => Object.values(tasksMap), [tasksMap]);
  const [openId, setOpenId] = useState<string | null>(null);
  const person = openId ? people.find((item) => item.id === openId) : null;
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">People</h1>
      <div className="grid gap-3 md:grid-cols-3">
        {people.map((item) => {
          const assignedControls = controls.filter((control) => control.ownerId === item.id).length;
          const openTasks = tasks.filter((task) => task.assigneeId === item.id && task.state !== "done").length;
          return (
            <button key={item.id} type="button" onClick={() => setOpenId(item.id)} className="text-left">
              <Card className="space-y-2">
                <div className="flex items-center gap-2">
                  <Avatar name={item.name} />
                  <div>
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{item.role}</div>
                  </div>
                </div>
                <div className="text-sm text-[var(--text-secondary)]">{item.department}</div>
                <div className="text-sm tabular">{assignedControls} controls · {openTasks} open tasks</div>
              </Card>
            </button>
          );
        })}
      </div>
      <Drawer open={Boolean(person)} title={person?.name ?? ""} onClose={() => setOpenId(null)}>
        <div className="space-y-2 text-sm">
          <div>{person?.role}</div>
          <div>{person?.email}</div>
          <div className="label mt-2">Assignments</div>
          {controls
            .filter((control) => control.ownerId === person?.id)
            .slice(0, 12)
            .map((control) => (
              <div key={control.id} className="rounded-[6px] border border-[var(--border-subtle)] p-2">
                {control.id} · {control.name}
              </div>
            ))}
        </div>
      </Drawer>
    </div>
  );
}
