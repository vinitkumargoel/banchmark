// file: src/pages/modals/NewVendorModal.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, Input, Textarea, Select, Combobox, Button, Avatar, type ComboboxOption } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useToast } from "@/stores/toastStore";
import type { VendorTier } from "@/types/enums";

const TIERS = [{ value: "critical", label: "Critical" }, { value: "high", label: "High" }, { value: "medium", label: "Medium" }, { value: "low", label: "Low" }];

export default function NewVendorModal() {
  const navigate = useNavigate();
  const people = useEntitiesStore((s) => s.people);
  const currentUserId = useEntitiesStore((s) => s.currentUserId);
  const addVendor = useEntitiesStore((s) => s.addVendor);
  const toast = useToast();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Cloud infrastructure");
  const [tier, setTier] = useState<VendorTier>("medium");
  const [ownerId, setOwnerId] = useState(currentUserId);
  const [spend, setSpend] = useState("2000");
  const [services, setServices] = useState("");
  const [data, setData] = useState("");
  const [residency, setResidency] = useState("US (us-east-1)");
  const [submitted, setSubmitted] = useState(false);

  const ownerOptions: ComboboxOption[] = people.map((p) => ({ value: p.id, label: p.name, description: p.title, icon: <Avatar name={p.name} size="xs" decorative /> }));
  const close = () => navigate("/app/vendors");

  const submit = () => {
    setSubmitted(true);
    if (!name.trim()) return;
    const id = addVendor({ name: name.trim(), category, tier, ownerId, monthlySpend: Number(spend) || 0, servicesProvided: services.trim() || "—", dataProcessed: data.trim() || "—", dataResidency: residency });
    toast.success("Vendor created", `${name.trim()} was added for review.`);
    navigate(`/app/vendors/${id}`);
  };

  return (
    <Dialog open onClose={close} title="New vendor" description="Add a third-party vendor to begin risk assessment." size="lg"
      footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button variant="primary" onClick={submit}>Create vendor</Button></>}>
      <div className="space-y-4">
        <label className="block space-y-1"><span className="overline text-tertiary">Vendor name</span><Input value={name} onChange={(e) => setName(e.target.value)} invalid={submitted && !name.trim()} placeholder="e.g. PagerDuty" autoFocus /></label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block space-y-1"><span className="overline text-tertiary">Category</span><Input value={category} onChange={(e) => setCategory(e.target.value)} /></label>
          <label className="block space-y-1"><span className="overline text-tertiary">Tier</span><Select options={TIERS} value={tier} onChange={(e) => setTier(e.target.value as VendorTier)} /></label>
          <label className="block space-y-1"><span className="overline text-tertiary">Owner</span><Combobox ariaLabel="Owner" value={ownerId} options={ownerOptions} onChange={setOwnerId} /></label>
          <label className="block space-y-1"><span className="overline text-tertiary">Monthly spend (USD)</span><Input type="number" value={spend} onChange={(e) => setSpend(e.target.value)} /></label>
        </div>
        <label className="block space-y-1"><span className="overline text-tertiary">Services provided</span><Textarea value={services} onChange={(e) => setServices(e.target.value)} rows={2} /></label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block space-y-1"><span className="overline text-tertiary">Data processed</span><Input value={data} onChange={(e) => setData(e.target.value)} /></label>
          <label className="block space-y-1"><span className="overline text-tertiary">Data residency</span><Select options={[{ value: "US (us-east-1)", label: "US (us-east-1)" }, { value: "EU (eu-west-1)", label: "EU (eu-west-1)" }, { value: "Multi-region (US/EU)", label: "Multi-region (US/EU)" }, { value: "US only", label: "US only" }]} value={residency} onChange={(e) => setResidency(e.target.value)} /></label>
        </div>
      </div>
    </Dialog>
  );
}
