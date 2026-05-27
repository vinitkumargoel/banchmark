// file: src/pages/controls/ControlsConfig.tsx
import { format } from "date-fns";
import type { Control } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Badge } from "../../components/ui/Badge";
import { StatusDot } from "../../components/ui/StatusDot";
import { Avatar } from "../../components/ui/Avatar";
import type { Column } from "../../components/ui/DataTable";
import type { KanbanColumn } from "../../components/ui/Kanban";

export const statusColors: Record<string, "success" | "warning" | "danger" | "info" | "neutral"> = {
  implemented: "success",
  in_progress: "info",
  needs_review: "warning",
  failing: "danger",
  not_started: "neutral",
};

export function useControlsColumns(onOpenDrawer: (id: string) => void): Column<Control>[] {
  const people = useEntitiesStore((s) => s.people);
  const evidence = useEntitiesStore((s) => s.evidence);

  return [
    { key: "id", header: "ID", sortable: true, width: "110px", cell: (r) => <span className="mono text-[12px]">{r.id}</span> },
    {
      key: "name", header: "Name", sortable: true,
      cell: (r) => (
        <button className="text-text-primary hover:text-accent font-medium text-left" onClick={() => onOpenDrawer(r.id)}>
          {r.name}
        </button>
      ),
    },
    {
      key: "frameworks", header: "Frameworks",
      cell: (r) => (
        <div className="flex flex-wrap gap-0.5">
          {[...new Set(r.frameworkRequirements.map((fr) => fr.frameworkKey))].map((fk) => (
            <Badge key={fk} variant="default" className="text-[10px]">{fk.toUpperCase()}</Badge>
          ))}
        </div>
      ),
    },
    {
      key: "status", header: "Status", sortable: true,
      cell: (r) => (
        <span className="flex items-center gap-1.5">
          <StatusDot color={statusColors[r.status] as "success" | "warning" | "danger" | "info" | "neutral"} />
          <span className="text-[12px] capitalize">{r.status.replace(/_/g, " ")}</span>
        </span>
      ),
    },
    {
      key: "owner", header: "Owner", sortable: true,
      cell: (r) => {
        const p = people.find((pp) => pp.id === r.ownerId);
        return p ? (
          <span className="flex items-center gap-1.5">
            <Avatar name={p.name} size="sm" />
            <span className="text-[12px] truncate max-w-[100px]">{p.name}</span>
          </span>
        ) : null;
      },
    },
    {
      key: "evidence", header: "Evidence", sortable: true,
      cell: (r) => <span className="tabular-nums text-[12px]">{evidence.filter((e) => e.controlIds.includes(r.id)).length}</span>,
    },
    { key: "lastReviewed", header: "Last Reviewed", sortable: true, cell: (r) => <span className="text-[12px]">{format(new Date(r.lastReviewed), "MMM d, yyyy")}</span> },
    { key: "nextReview", header: "Next Review", sortable: true, cell: (r) => <span className="text-[12px]">{format(new Date(r.nextReview), "MMM d, yyyy")}</span> },
  ];
}

export function useControlsKanban(filtered: Control[]): KanbanColumn<Control>[] {
  return [
    { id: "not_started", title: "Not Started", items: filtered.filter((c) => c.status === "not_started") },
    { id: "in_progress", title: "In Progress", items: filtered.filter((c) => c.status === "in_progress") },
    { id: "implemented", title: "Implemented", items: filtered.filter((c) => c.status === "implemented") },
    { id: "needs_review", title: "Needs Review", items: filtered.filter((c) => c.status === "needs_review") },
    { id: "failing", title: "Failing", items: filtered.filter((c) => c.status === "failing") },
  ];
}
