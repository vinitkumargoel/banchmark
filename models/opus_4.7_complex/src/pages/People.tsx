// file: src/pages/People.tsx
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, Drawer, Avatar } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useEntityDrawer } from "@/hooks/useEntityDrawer";
import { controlStatusMeta, taskStateMeta } from "@/lib/status";
import { formatDate } from "@/lib/format";

export default function People() {
  const people = useEntitiesStore((s) => s.people);
  const controls = useEntitiesStore((s) => s.controls);
  const tasks = useEntitiesStore((s) => s.tasks);
  const drawer = useEntityDrawer();

  const controlsByOwner = useMemo(() => {
    const m = new Map<string, typeof controls>();
    for (const c of controls) (m.get(c.ownerId) ?? m.set(c.ownerId, []).get(c.ownerId)!).push(c);
    return m;
  }, [controls]);
  const tasksByAssignee = useMemo(() => {
    const m = new Map<string, typeof tasks>();
    for (const t of tasks) if (t.state !== "done") (m.get(t.assigneeId) ?? m.set(t.assigneeId, []).get(t.assigneeId)!).push(t);
    return m;
  }, [tasks]);

  const selected = drawer.drawer?.type === "person" ? people.find((p) => p.id === drawer.drawer!.id) : undefined;
  const selControls = selected ? controlsByOwner.get(selected.id) ?? [] : [];
  const selTasks = selected ? tasksByAssignee.get(selected.id) ?? [] : [];

  return (
    <div>
      <PageHeader title="People" description={`${people.length} people in the workspace`} />
      <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {people.map((p) => (
          <button key={p.id} type="button" onClick={() => drawer.open("person", p.id)} className="text-left">
            <Card padded className="h-full transition-colors hover:border-strong">
              <div className="flex items-center gap-3">
                <Avatar name={p.name} size="lg" decorative />
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-primary">{p.name}{p.isCurrentUser && <span className="ml-1.5 rounded-chip bg-info-soft px-1 text-[10px] font-medium text-info">You</span>}</p>
                  <p className="truncate text-[12px] text-tertiary">{p.title} · {p.department}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-subtle pt-3 text-center">
                <div><p className="tnum text-lg font-semibold text-primary">{(controlsByOwner.get(p.id) ?? []).length}</p><p className="text-[11px] text-tertiary">Controls</p></div>
                <div><p className="tnum text-lg font-semibold text-primary">{(tasksByAssignee.get(p.id) ?? []).length}</p><p className="text-[11px] text-tertiary">Open tasks</p></div>
              </div>
            </Card>
          </button>
        ))}
      </div>

      <Drawer open={selected != null} onClose={drawer.close} width={560} title={selected?.name}
        headerAccessory={selected && <span className="text-[12px] text-tertiary">{selected.title}</span>}>
        {selected && (
          <div className="space-y-5 p-4">
            <div>
              <p className="overline mb-2 text-tertiary">Assigned controls ({selControls.length})</p>
              <div className="space-y-1.5">
                {selControls.length === 0 && <p className="text-[13px] text-tertiary">No controls assigned.</p>}
                {selControls.map((c) => (
                  <Link key={c.id} to={`/app/controls?drawer=control:${c.id}`} className="flex items-center gap-2 rounded-control border border-subtle p-2 hover:bg-surface-2">
                    <span className="font-mono text-[11px] text-tertiary">{c.code}</span>
                    <span className="min-w-0 flex-1 truncate text-[13px] text-primary">{c.name}</span>
                    <StatusBadge meta={controlStatusMeta(c.status)} />
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="overline mb-2 text-tertiary">Open tasks ({selTasks.length})</p>
              <div className="space-y-1.5">
                {selTasks.length === 0 && <p className="text-[13px] text-tertiary">No open tasks.</p>}
                {selTasks.map((t) => (
                  <div key={t.id} className="flex items-center gap-2 rounded-control border border-subtle p-2">
                    <span className="min-w-0 flex-1 truncate text-[13px] text-primary">{t.title}</span>
                    <StatusBadge meta={taskStateMeta(t.state)} />
                    <span className="tnum text-[11px] text-tertiary">{formatDate(t.dueDate)}</span>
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
