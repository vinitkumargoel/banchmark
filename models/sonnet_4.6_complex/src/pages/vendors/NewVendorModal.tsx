import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog } from "../../components/ui/Dialog";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { useToast } from "../../components/ui/Toast";
import { CURRENT_USER } from "../../data/people";
import type { VendorTier } from "../../types";

const TIER_OPTIONS = [
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const CATEGORY_OPTIONS = [
  { value: "", label: "Select category..." },
  { value: "Cloud Infrastructure", label: "Cloud Infrastructure" },
  { value: "Observability & Monitoring", label: "Observability & Monitoring" },
  { value: "Data Warehouse", label: "Data Warehouse" },
  { value: "Identity & Access Management", label: "Identity & Access Management" },
  { value: "Communications", label: "Communications" },
  { value: "Source Code Management", label: "Source Code Management" },
  { value: "Payment Processing", label: "Payment Processing" },
  { value: "CRM", label: "CRM" },
  { value: "Design Tools", label: "Design Tools" },
  { value: "Project Management", label: "Project Management" },
  { value: "Documentation", label: "Documentation" },
  { value: "Security", label: "Security" },
  { value: "Other", label: "Other" },
];

interface FormData {
  name: string;
  category: string;
  tier: VendorTier;
  website: string;
  description: string;
  contactName: string;
  contactEmail: string;
  contractStart: string;
  contractEnd: string;
  monthlySpend: string;
}

export default function NewVendorModal() {
  const navigate = useNavigate();
  const { addVendor } = useEntitiesStore();
  const addToast = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<FormData>({
    name: "", category: "", tier: "medium", website: "https://",
    description: "", contactName: "", contactEmail: "",
    contractStart: "", contractEnd: "", monthlySpend: "",
  });

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  }

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs["name"] = "Vendor name is required";
    if (!form.category) errs["category"] = "Category is required";
    if (!form.contactName.trim()) errs["contactName"] = "Contact name is required";
    if (!form.contactEmail.trim()) errs["contactEmail"] = "Contact email is required";
    if (!form.contractStart) errs["contractStart"] = "Contract start date is required";
    if (!form.contractEnd) errs["contractEnd"] = "Contract end date is required";
    if (!form.monthlySpend || isNaN(Number(form.monthlySpend))) errs["monthlySpend"] = "Valid monthly spend is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    addVendor({
      name: form.name.trim(),
      category: form.category,
      tier: form.tier,
      website: form.website,
      description: form.description.trim(),
      primaryContactName: form.contactName.trim(),
      primaryContactEmail: form.contactEmail.trim(),
      contractStart: form.contractStart,
      contractEnd: form.contractEnd,
      monthlySpend: Number(form.monthlySpend),
      questionnaireCompletionPct: 0,
      lastReviewedAt: null,
      linkedRiskIds: [],
      createdBy: CURRENT_USER.id,
    });
    addToast({ title: "Vendor added", variant: "success" });
    navigate("/app/vendors");
  }

  return (
    <Dialog open onClose={() => navigate("/app/vendors")} title="Add Vendor" description="Register a new third-party vendor." size="md">
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Vendor Name" value={form.name} onChange={(e) => update("name", e.target.value)} error={errors["name"]} required fullWidth placeholder="e.g. Acme Corp" />
          <Select label="Category" value={form.category} onChange={(e) => update("category", e.target.value)} options={CATEGORY_OPTIONS} error={errors["category"]} required fullWidth />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Select label="Risk Tier" value={form.tier} onChange={(e) => update("tier", e.target.value as VendorTier)} options={TIER_OPTIONS} fullWidth />
          <Input label="Website" value={form.website} onChange={(e) => update("website", e.target.value)} fullWidth placeholder="https://vendor.com" />
        </div>
        <Textarea label="Description" value={form.description} onChange={(e) => update("description", e.target.value)} rows={2} fullWidth placeholder="Brief description of services provided..." />
        <hr className="border-[var(--border-subtle)]" />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Primary Contact Name" value={form.contactName} onChange={(e) => update("contactName", e.target.value)} error={errors["contactName"]} required fullWidth />
          <Input label="Contact Email" type="email" value={form.contactEmail} onChange={(e) => update("contactEmail", e.target.value)} error={errors["contactEmail"]} required fullWidth />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Input label="Contract Start" type="date" value={form.contractStart} onChange={(e) => update("contractStart", e.target.value)} error={errors["contractStart"]} required fullWidth />
          <Input label="Contract End" type="date" value={form.contractEnd} onChange={(e) => update("contractEnd", e.target.value)} error={errors["contractEnd"]} required fullWidth />
          <Input label="Monthly Spend ($)" type="number" value={form.monthlySpend} onChange={(e) => update("monthlySpend", e.target.value)} error={errors["monthlySpend"]} required fullWidth placeholder="0" />
        </div>
      </div>
      <div className="px-5 py-4 border-t border-[var(--border-subtle)] flex items-center justify-end gap-2">
        <Button variant="ghost" onClick={() => navigate("/app/vendors")}>Cancel</Button>
        <Button onClick={handleSubmit}>Add Vendor</Button>
      </div>
    </Dialog>
  );
}
