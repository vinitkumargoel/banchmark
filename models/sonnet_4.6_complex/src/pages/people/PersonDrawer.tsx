import { Drawer } from "../../components/ui/Drawer";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import { PEOPLE } from "../../data/people";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { format } from "date-fns";
import { clsx } from "clsx";
import type { ControlStatus, TaskState } from "../../types";

const CONTROL_STATUS_VARIANT: Record<ControlStatus, "success" | "info" | "warning" | "danger" | "default"> = {
  implemented: "success",
  in_progress: "info",
  needs_review: "warning",
  failing: "danger",
  not_started: "default",
};
const TASK_STATE_VARIANT: Record<TaskState, "default" | "info" | "warning" | "success" | "danger"> = {
  todo: "default", in_progress: "info", blocked: "danger", in_review: "warning", done: "success",
};

interface Props {
  personId: string;
  onClose: () => void;
}

export function PersonDrawer({ personId, onClose }: Props) {
  const person = PEOPLE.find((p) => p.id === personId);
  const { controls, risks, tasks } = useEntitiesStore();

  if (!person) return null;

  const ownedControls = controls.filter((c) => c.ownerId === person.id);
  const ownedRisks = risks.filter((r) => r.ownerId === person.id);
  const assignedTasks = tasks.filter((t) => t.assigneeId === person.id);
  const openTasks = assignedTasks.filter((t) => t.state !== "done");

  return (
    <Drawer open onClose={onClose} title={person.name} description={person.email} width="500px">
      <div className="flex-1 overflow-y-auto">
        {/* Profile header */}
        <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center gap-4">
          <Avatar name={person.name} size="lg" />
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">{person.name}</p>
            <p className="text-xs text-[var(--text-secondary)]">{person.role}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{person.department}</p>
            {person.isCurrentUser && <Badge variant="info" className="mt-1">You</Badge>}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
          {[
            { label: "Controls", value: ownedControls.length },
            { label: "Risks", value: ownedRisks.length },
            { label: "Open Tasks", value: openTasks.length },
          ].map(({ label, value }) => (
            <div key={label} className="px-4 py-3 text-center">
              <p className="text-lg font-bold text-[var(--text-primary)]">{value}</p>
              <p className="text-xs text-[var(--text-tertiary)]">{label}</p>
            </div>
          ))}
        </div>

        {/* Open tasks */}
        <div className="p-5 space-y-3">
          <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">Open Tasks</h3>
          {openTasks.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)]">No open tasks.</p>
          ) : (
            <div className="space-y-2">
              {openTasks.slice(0, 10).map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-2 rounded-[6px] border border-[var(--border-subtle)]">
                  <Badge variant={TASK_STATE_VARIANT[task.state]} className="shrink-0">{task.state.replace("_", " ")}</Badge>
                  <span className="text-xs text-[var(--text-primary)] flex-1 truncate">{task.title}</span>
                  {task.dueDate && (
                    <span className={clsx("text-[10px] shrink-0",
                      new Date(task.dueDate) < new Date() ? "text-[var(--danger-fg)]" : "text-[var(--text-tertiary)]"
                    )}>
                      {format(new Date(task.dueDate), "MMM d")}
                    </span>
                  )}
                </div>
              ))}
              {openTasks.length > 10 && (
                <p className="text-xs text-[var(--text-tertiary)]">+{openTasks.length - 10} more tasks</p>
              )}
            </div>
          )}

          <hr className="border-[var(--border-subtle)]" />

          {/* Owned controls */}
          <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">Owned Controls</h3>
          {ownedControls.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)]">No controls assigned.</p>
          ) : (
            <div className="space-y-2">
              {ownedControls.slice(0, 8).map((ctrl) => (
                <div key={ctrl.id} className="flex items-center gap-3 p-2 rounded-[6px] border border-[var(--border-subtle)]">
                  <span className="font-mono text-[10px] text-[var(--text-tertiary)] shrink-0 w-20">{ctrl.id}</span>
                  <span className="text-xs text-[var(--text-primary)] flex-1 truncate">{ctrl.name}</span>
                  <Badge variant={CONTROL_STATUS_VARIANT[ctrl.status]}>{ctrl.status.replace("_", " ")}</Badge>
                </div>
              ))}
              {ownedControls.length > 8 && (
                <p className="text-xs text-[var(--text-tertiary)]">+{ownedControls.length - 8} more controls</p>
              )}
            </div>
          )}

          <hr className="border-[var(--border-subtle)]" />

          {/* Owned risks */}
          <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">Owned Risks</h3>
          {ownedRisks.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)]">No risks assigned.</p>
          ) : (
            <div className="space-y-2">
              {ownedRisks.slice(0, 6).map((risk) => (
                <div key={risk.id} className="flex items-center gap-3 p-2 rounded-[6px] border border-[var(--border-subtle)]">
                  <span className="font-mono text-[10px] text-[var(--text-tertiary)] shrink-0 w-16">{risk.id}</span>
                  <span className="text-xs text-[var(--text-primary)] flex-1 truncate">{risk.title}</span>
                  <span className={clsx("text-[10px] font-medium capitalize shrink-0",
                    risk.severity === "critical" ? "text-[var(--danger-fg)]" :
                    risk.severity === "high" ? "text-[var(--warning-fg)]" :
                    risk.severity === "medium" ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                  )}>{risk.severity}</span>
                </div>
              ))}
              {ownedRisks.length > 6 && (
                <p className="text-xs text-[var(--text-tertiary)]">+{ownedRisks.length - 6} more risks</p>
              )}
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
}
