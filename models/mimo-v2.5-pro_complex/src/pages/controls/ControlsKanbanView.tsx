import { useMemo } from "react";
import { usePeople } from "../../stores/entities-store";
import { Kanban } from "../../components/ui/Kanban";
import { Avatar } from "../../components/ui/Avatar";
import { type Control, type ControlStatus } from "../../types";

const statusLabels: Record<ControlStatus, string> = {
  not_started: "Not Started", in_progress: "In Progress", implemented: "Implemented", needs_review: "Needs Review", failing: "Failing",
};

interface Props {
  controls: Control[];
  onStatusChange: (id: string, status: ControlStatus) => void;
}

export function ControlsKanbanView({ controls, onStatusChange }: Props) {
  const peopleRecord = usePeople();
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const kanbanColumns = (
    ["not_started", "in_progress", "implemented", "needs_review", "failing"] as ControlStatus[]
  ).map((status) => ({
    id: status,
    title: statusLabels[status],
    items: controls.filter((c) => c.status === status),
    color: status === "implemented" ? "var(--success-fg)" : status === "failing" ? "var(--danger-fg)" : status === "needs_review" ? "var(--warning-fg)" : status === "in_progress" ? "var(--info-fg)" : "var(--text-tertiary)",
  }));

  return (
    <Kanban
      columns={kanbanColumns}
      getItemId={(item) => item.id}
      renderItem={(item) => (
        <div className="p-3 rounded-[var(--radius-card)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border)] transition-colors">
          <p className="text-xs font-mono text-[var(--text-tertiary)] mb-1">{item.id}</p>
          <p className="text-sm font-medium text-[var(--text-primary)] mb-2">{item.name}</p>
          <div className="flex items-center justify-between">
            <Avatar name={personMap[item.ownerId] ?? "Unknown"} size="sm" />
            <span className="text-xs text-[var(--text-tertiary)] tabular-nums">{item.evidenceIds.length} evidence</span>
          </div>
        </div>
      )}
      onMove={(itemId, _from, to) => onStatusChange(itemId, to as ControlStatus)}
    />
  );
}
