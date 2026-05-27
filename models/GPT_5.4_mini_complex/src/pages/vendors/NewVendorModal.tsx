import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Dialog, Input, Select } from "@/components/ui";
import { useEntitiesStore, selectCurrentUser } from "@/stores/useEntitiesStore";

export function NewVendorModal(): JSX.Element {
  const navigate = useNavigate();
  const currentUser = useEntitiesStore(selectCurrentUser);
  const createVendor = useEntitiesStore((state) => state.createVendor);
  const [name, setName] = useState("");
  function handleCreate(): void {
    if (!currentUser) return;
    createVendor({
      id: `VND-${Date.now()}`,
      name,
      category: "Cloud infra",
      tier: "medium",
      monthlySpend: 1000,
      contractStartAt: new Date().toISOString(),
      contractEndAt: new Date().toISOString(),
      ownerId: currentUser.id,
      questionnaireCompletion: 0,
      status: "active",
      services: [],
      dataProcessed: [],
      dataResidency: "US",
      questionnaire: [],
      risks: [],
      createdBy: currentUser.id,
    }, currentUser.id);
    navigate(-1);
  }

  return <Dialog open onOpenChange={(open) => { if (!open) navigate(-1); }} title="New vendor"><div className="space-y-3 p-4"><Input placeholder="Vendor name" value={name} onChange={(event) => setName(event.target.value)} /><Select><option>Cloud infra</option></Select><Button onClick={handleCreate}>Create</Button></div></Dialog>;
}
