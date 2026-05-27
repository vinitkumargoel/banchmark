import { useMemo } from "react";
import { GraduationCap } from "lucide-react";
import { useTrainings } from "../stores/entities-store";
import { DataTable, type Column } from "../components/ui/DataTable";
import { Progress } from "../components/ui/Progress";
import { EmptyState } from "../components/ui/EmptyState";
import type { Training } from "../types";
import { format } from "date-fns";

export default function TrainingsPage() {
  const trainingsRecord = useTrainings();
  const trainings = useMemo(() => Object.values(trainingsRecord), [trainingsRecord]);

  const columns: Column<Training>[] = [
    { id: "name", header: "Name", accessor: (row) => <span className="font-medium text-[var(--text-primary)]">{row.name}</span> },
    { id: "category", header: "Category", accessor: (row) => <span className="text-sm text-[var(--text-secondary)]">{row.category}</span>, width: "120px" },
    { id: "assigned", header: "Assigned", accessor: (row) => <span className="tabular-nums text-sm">{row.assignedPeople.length}</span>, width: "80px" },
    { id: "completion", header: "Completion", accessor: (row) => { const completed = row.completions.filter((c) => c.completedAt !== null).length; const total = row.assignedPeople.length; const pct = total > 0 ? Math.round((completed / total) * 100) : 0; return <div className="flex items-center gap-2"><Progress value={pct} className="w-20" /><span className="text-xs tabular-nums text-[var(--text-secondary)]">{pct}%</span></div>; }, width: "140px" },
    { id: "dueDate", header: "Due Date", accessor: (row) => <span className="text-xs text-[var(--text-secondary)] tabular-nums">{format(new Date(row.dueDate), "MMM d, yyyy")}</span>, width: "120px" },
  ];

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Trainings</h1>
      <DataTable columns={columns} data={trainings} getRowId={(row) => row.id} emptyState={<EmptyState icon={GraduationCap} title="No trainings found" description="Create trainings to track compliance." />} />
    </div>
  );
}
