// file: src/pages/modals/NewControlModal.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, Input, Textarea, Select, Combobox, Checkbox, Button, Avatar, type ComboboxOption } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useToast } from "@/stores/toastStore";
import { FRAMEWORK_KEYS, FRAMEWORK_LABEL } from "@/lib/frameworkMeta";
import type { ControlStatus, FrameworkKey } from "@/types/enums";

const STATUS_OPTIONS = [
  { value: "not_started", label: "Not started" },
  { value: "in_progress", label: "In progress" },
  { value: "implemented", label: "Implemented" },
  { value: "needs_review", label: "Needs review" },
];

export default function NewControlModal() {
  const navigate = useNavigate();
  const people = useEntitiesStore((s) => s.people);
  const currentUserId = useEntitiesStore((s) => s.currentUserId);
  const addControl = useEntitiesStore((s) => s.addControl);
  const toast = useToast();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [ownerId, setOwnerId] = useState(currentUserId);
  const [status, setStatus] = useState<ControlStatus>("not_started");
  const [frameworks, setFrameworks] = useState<FrameworkKey[]>(["soc2"]);
  const [submitted, setSubmitted] = useState(false);

  const ownerOptions: ComboboxOption[] = people.map((p) => ({ value: p.id, label: p.name, description: p.title, icon: <Avatar name={p.name} size="xs" decorative /> }));
  const close = () => navigate("/app/controls");

  const submit = () => {
    setSubmitted(true);
    if (!name.trim()) return;
    const id = addControl({ name: name.trim(), description: description.trim() || "New internal control.", ownerId, status, frameworks });
    toast.success("Control created", `${name.trim()} was added to the library.`);
    navigate(`/app/controls?drawer=control:${id}`);
  };

  return (
    <Dialog
      open
      onClose={close}
      title="New control"
      description="Add an internal control to the library and map it to frameworks."
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={close}>Cancel</Button>
          <Button variant="primary" onClick={submit}>Create control</Button>
        </>
      }
    >
      <div className="space-y-4">
        <label className="block space-y-1">
          <span className="overline text-tertiary">Control name</span>
          <Input value={name} onChange={(e) => setName(e.target.value)} invalid={submitted && !name.trim()} placeholder="e.g. Quarterly access reviews for production" autoFocus />
          {submitted && !name.trim() && <span className="text-[12px] text-danger">A control name is required.</span>}
        </label>
        <label className="block space-y-1">
          <span className="overline text-tertiary">Description</span>
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What this control achieves…" />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block space-y-1">
            <span className="overline text-tertiary">Owner</span>
            <Combobox ariaLabel="Owner" value={ownerId} options={ownerOptions} onChange={setOwnerId} />
          </label>
          <label className="block space-y-1">
            <span className="overline text-tertiary">Status</span>
            <Select options={STATUS_OPTIONS} value={status} onChange={(e) => setStatus(e.target.value as ControlStatus)} />
          </label>
        </div>
        <div className="space-y-1.5">
          <span className="overline text-tertiary">Frameworks</span>
          <div className="flex flex-wrap gap-3">
            {FRAMEWORK_KEYS.map((f) => (
              <Checkbox
                key={f}
                checked={frameworks.includes(f)}
                onChange={(on) => setFrameworks((prev) => (on ? [...prev, f] : prev.filter((x) => x !== f)))}
                label={FRAMEWORK_LABEL[f].short}
              />
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
}
