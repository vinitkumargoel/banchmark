import { useMemo } from "react";
import { useState } from "react";
import { DataTable, Drawer, Progress } from "../../components/ui";
import { useEntitiesStore } from "../../stores";

export function TrainingsPage() {
  const trainingsMap = useEntitiesStore((state) => state.trainings);
  const people = useEntitiesStore((state) => state.people);
  const trainings = useMemo(() => Object.values(trainingsMap), [trainingsMap]);
  const [openId, setOpenId] = useState<string | null>(null);
  const training = trainings.find((item) => item.id === openId) ?? null;
  const columns = [
    {
      key: "title",
      label: "Training",
      render: (row: (typeof trainings)[number]) => (
        <button type="button" className="text-left hover:underline" onClick={() => setOpenId(row.id)}>
          {row.title}
        </button>
      )
    },
    {
      key: "rate",
      label: "Completion",
      render: (row: (typeof trainings)[number]) => (
        <div className="w-40">
          <Progress value={row.completionRate} />
        </div>
      )
    },
    { key: "pct", label: "Percent", render: (row: (typeof trainings)[number]) => `${row.completionRate}%` }
  ];
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Trainings</h1>
      <DataTable rows={trainings} columns={columns} selected={[]} onSelectedChange={() => undefined} />
      <Drawer open={Boolean(training)} title={training?.title ?? ""} onClose={() => setOpenId(null)}>
        <div className="space-y-2 text-sm">
          {training?.assignments.map((assignment) => (
            <div key={assignment.personId} className="rounded-[6px] border border-[var(--border-subtle)] p-2">
              <div>{people[assignment.personId]?.name}</div>
              <div className="text-xs text-[var(--text-secondary)]">{assignment.completed ? "Completed" : "Pending"}</div>
            </div>
          ))}
        </div>
      </Drawer>
    </div>
  );
}
