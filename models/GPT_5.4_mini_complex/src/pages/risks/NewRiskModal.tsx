import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Dialog, Input, Select, Textarea } from "@/components/ui";
import { useEntitiesStore, selectCurrentUser } from "@/stores/useEntitiesStore";

export function NewRiskModal(): JSX.Element {
  const navigate = useNavigate();
  const createRisk = useEntitiesStore((state) => state.createRisk);
  const currentUser = useEntitiesStore(selectCurrentUser);
  const [title, setTitle] = useState("");
  function handleCreate(): void {
    if (!currentUser) return;
    createRisk({
      id: `RSK-${Date.now()}`,
      title,
      ownerId: currentUser.id,
      frameworkKey: "soc2",
      likelihood: 3,
      impact: 3,
      inherentScore: 9,
      residualScore: 6,
      treatment: "mitigate",
      status: "identified",
      nextReviewAt: new Date().toISOString(),
      linkedControls: [],
      actions: [],
      summary: "",
      createdBy: currentUser.id,
    }, currentUser.id);
    navigate(-1);
  }

  return <Dialog open onOpenChange={(open) => { if (!open) navigate(-1); }} title="New risk"><div className="space-y-3 p-4"><Input placeholder="Risk title" value={title} onChange={(event) => setTitle(event.target.value)} /><Select><option>Mitigate</option></Select><Textarea placeholder="Summary" /><Button onClick={handleCreate}>Create</Button></div></Dialog>;
}
