// file: src/pages/controls/NewControlModal.tsx
import { useState } from "react";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { useToast } from "../../components/ui/Toast";
import type { Control } from "../../types";

interface NewControlModalProps {
  onClose: () => void;
}

export default function NewControlModal({ onClose }: NewControlModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [ownerId, setOwnerId] = useState("P-00001");
  const [cadence, setCadence] = useState("90");
  const createControl = useEntitiesStore((s) => s.createControl);
  const people = useEntitiesStore((s) => s.people);
  const { addToast } = useToast();

  const handleSubmit = () => {
    if (!name.trim()) return;

    const frameworks: Array<{ key: "soc2" | "iso27001" | "hipaa" | "gdpr" | "pci_dss"; reqId: string }> = [
      { key: "soc2", reqId: "NEW" },
    ];

    const now = new Date().toISOString();
    const nextReview = new Date();
    nextReview.setDate(nextReview.getDate() + parseInt(cadence));

    const control: Control = {
      id: `CTL-${String(Date.now()).slice(-5)}`,
      name: name.trim(),
      description: description.trim() || "No description provided",
      implementationGuidance: "Configure per your environment. See framework requirements for specific guidance.",
      testProcedure: "Review configuration against the mapped framework requirements. Document evidence of implementation.",
      status: "not_started",
      ownerId,
      reviewCadenceDays: parseInt(cadence),
      lastReviewed: now,
      nextReview: nextReview.toISOString(),
      frameworkRequirements: frameworks.map((f) => ({
        frameworkKey: f.key,
        requirementId: f.reqId,
        description: `Maps to ${f.key.toUpperCase()}`,
      })),
      activity: [],
      comments: [],
      createdAt: now,
      updatedAt: now,
      createdBy: "P-00001",
    };

    createControl(control);
    addToast(`Control ${name} created`, "success");
    onClose();
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-1">Name</label>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter control name" />
      </div>
      <div>
        <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-1">Description</label>
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter description" rows={3} />
      </div>
      <div>
        <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-1">Owner</label>
        <Select
          value={ownerId}
          onChange={(e) => setOwnerId(e.target.value)}
          options={people.map((p) => ({ value: p.id, label: p.name }))}
        />
      </div>
      <div>
        <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-1">Review Cadence</label>
        <Select
          value={cadence}
          onChange={(e) => setCadence(e.target.value)}
          options={[
            { value: "30", label: "30 days" },
            { value: "90", label: "90 days" },
            { value: "180", label: "180 days" },
            { value: "365", label: "365 days" },
          ]}
        />
      </div>
      <div className="flex items-center gap-2 pt-2">
        <Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button>
        <Button size="sm" onClick={handleSubmit} disabled={!name.trim()}>Create Control</Button>
      </div>
    </div>
  );
}
