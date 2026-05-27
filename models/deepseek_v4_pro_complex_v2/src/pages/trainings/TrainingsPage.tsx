// file: src/pages/trainings/TrainingsPage.tsx
import type { Training } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { DataTable, type Column } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";
import { Progress } from "../../components/ui/Progress";

export default function TrainingsPage() {
  const trainings = useEntitiesStore((s) => s.trainings);

  const columns: Column<Training>[] = [
    { key: "name", header: "Training", cell: (r) => <span className="text-[13px] font-medium">{r.name}</span> },
    { key: "category", header: "Category", cell: (r) => <span className="text-[12px]">{r.category}</span> },
    {
      key: "completion",
      header: "Completion",
      cell: (r) => {
        const done = r.assignments.filter((a) => a.completed).length;
        const pct = r.assignments.length > 0 ? Math.round((done / r.assignments.length) * 100) : 0;
        return (
          <div className="flex items-center gap-2">
            <Progress value={pct} size="sm" className="w-24" color={pct >= 90 ? "success" : pct >= 50 ? "accent" : "warning"} />
            <span className="text-[11px] tabular-nums">{done}/{r.assignments.length}</span>
          </div>
        );
      },
    },
    { key: "due", header: "Due", cell: (r) => <span className="text-[12px]">Within {r.dueDays} days</span> },
  ];

  return (
    <div className="p-6">
      <h1 className="text-[24px] font-semibold text-text-primary mb-6">Trainings</h1>
      {trainings.length === 0 ? (
        <EmptyState title="No trainings" />
      ) : (
        <DataTable columns={columns} data={trainings} keyExtractor={(t) => t.id} selectedIds={new Set()} onSelectionChange={() => {}} />
      )}
    </div>
  );
}