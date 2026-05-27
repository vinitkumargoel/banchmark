import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { Card, Drawer } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

export function TrainingsPage(): JSX.Element {
  const trainings = useEntitiesStore(useShallow((state) => Object.values(state.trainings)));
  const [id, setId] = useState("");
  const training = trainings.find((item) => item.id === id);
  return <PageFrame title="Trainings"><div className="space-y-2">{trainings.map((item) => <button key={item.id} onClick={() => setId(item.id)}><Card className="flex items-center justify-between p-[var(--card-pad)]"><div><div className="font-medium">{item.title}</div><div className="text-sm text-[var(--text-secondary)]">{item.completionRate}% complete</div></div></Card></button>)}</div><Drawer open={Boolean(training)} onOpenChange={(open) => { if (!open) setId(""); }} title={training?.title ?? "Training"}>{training ? <div className="space-y-2 p-4">{training.assignments.map((assignment) => <Card key={assignment.id} className="p-[var(--card-pad)] text-sm">{assignment.personId}</Card>)}</div> : null}</Drawer></PageFrame>;
}
