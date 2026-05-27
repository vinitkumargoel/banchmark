import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog } from "../../components/ui/Dialog";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";
import { useToast } from "../../components/ui/Toast";
import type { ControlStatus, FrameworkKey } from "../../types";
import { Checkbox } from "../../components/ui/Checkbox";

export default function NewControlModal() {
  const navigate = useNavigate();
  const { addControl } = useEntitiesStore();
  const addToast = useToast();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [guidance, setGuidance] = useState("");
  const [ownerId, setOwnerId] = useState(PEOPLE[0]?.id ?? "");
  const [selectedFrameworks, setSelectedFrameworks] = useState<FrameworkKey[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const FRAMEWORKS: FrameworkKey[] = ["soc2", "iso27001", "hipaa", "gdpr", "pci_dss"];
  const FRAMEWORK_LABELS: Record<FrameworkKey, string> = {
    soc2: "SOC 2", iso27001: "ISO 27001", hipaa: "HIPAA", gdpr: "GDPR", pci_dss: "PCI DSS",
  };

  function toggleFramework(fw: FrameworkKey) {
    setSelectedFrameworks((prev) =>
      prev.includes(fw) ? prev.filter((f) => f !== fw) : [...prev, fw]
    );
  }

  function validate() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs["name"] = "Name is required";
    if (!description.trim()) errs["description"] = "Description is required";
    if (!ownerId) errs["owner"] = "Owner is required";
    return errs;
  }

  function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    addControl({
      name: name.trim(),
      description: description.trim(),
      implementationGuidance: guidance.trim(),
      testProcedure: "",
      frameworks: selectedFrameworks,
      requirementIds: [],
      status: "not_started" as ControlStatus,
      ownerId,
      lastReviewedAt: null,
      nextReviewAt: null,
      evidenceCount: 0,
      createdBy: ownerId,
    });

    addToast({ title: "Control created", variant: "success" });
    navigate("/app/controls");
  }

  return (
    <Dialog
      open
      onClose={() => navigate("/app/controls")}
      title="New Control"
      description="Define a new security control for your program."
      size="md"
    >
      <div className="p-5 space-y-4">
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Multi-Factor Authentication"
          error={errors["name"]}
          required
          fullWidth
        />
        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what this control requires..."
          error={errors["description"]}
          required
          fullWidth
          rows={3}
        />
        <Textarea
          label="Implementation Guidance"
          value={guidance}
          onChange={(e) => setGuidance(e.target.value)}
          placeholder="How to implement this control..."
          fullWidth
          rows={2}
        />
        <Select
          label="Owner"
          value={ownerId}
          onChange={(e) => setOwnerId(e.target.value)}
          options={PEOPLE.map((p) => ({ value: p.id, label: p.name }))}
          error={errors["owner"]}
          required
          fullWidth
        />
        <div>
          <p className="text-xs font-medium text-[var(--text-secondary)] mb-2">Frameworks</p>
          <div className="flex flex-wrap gap-3">
            {FRAMEWORKS.map((fw) => (
              <Checkbox
                key={fw}
                checked={selectedFrameworks.includes(fw)}
                onChange={() => toggleFramework(fw)}
                label={FRAMEWORK_LABELS[fw]}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="px-5 py-4 border-t border-[var(--border-subtle)] flex items-center justify-end gap-2">
        <Button variant="ghost" onClick={() => navigate("/app/controls")}>Cancel</Button>
        <Button onClick={handleSubmit}>Create control</Button>
      </div>
    </Dialog>
  );
}
