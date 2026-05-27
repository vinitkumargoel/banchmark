import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Dialog, Input, Select } from "@/components/ui";
import { useEntitiesStore, selectCurrentUser } from "@/stores/useEntitiesStore";

export function NewControlModal(): JSX.Element {
  const navigate = useNavigate();
  const createControl = useEntitiesStore((state) => state.createControl);
  const currentUser = useEntitiesStore(selectCurrentUser);
  const [name, setName] = useState("");
  return <Dialog open onOpenChange={(open) => { if (!open) navigate(-1); }} title="New control"><div className="space-y-3 p-4"><Input placeholder="Control name" value={name} onChange={(event) => setName(event.target.value)} /><Select><option>SOC 2</option></Select><Button onClick={() => { if (!currentUser) return; createControl({ id: `CTL-${Date.now()}`, name, description: "", guidance: "", testProcedure: "", status: "not_started", ownerId: currentUser.id, reviewCadence: "Quarterly", lastReviewedAt: new Date().toISOString(), nextReviewAt: new Date().toISOString(), frameworkRequirements: [], evidence: [], comments: [], createdBy: currentUser.id }, currentUser.id); navigate(-1); }}>Create</Button></div></Dialog>;
}
