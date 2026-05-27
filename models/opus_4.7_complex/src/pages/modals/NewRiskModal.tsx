// file: src/pages/modals/NewRiskModal.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Check, X } from "lucide-react";
import { Dialog, Input, Textarea, Select, Combobox, RadioGroup, Button, Avatar, type ComboboxOption } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useDraftStore } from "@/stores/draftStore";
import { useToast } from "@/stores/toastStore";
import { riskBand } from "@/lib/risk";
import type { RiskTreatment } from "@/types/enums";

const STEPS = ["Identify", "Assess", "Treat", "Review"];
const CATEGORIES = ["Access management", "Vendor risk", "Data protection", "Infrastructure", "Application security", "Operational", "Compliance"];
const LEVELS = [1, 2, 3, 4, 5];
const TREATMENTS: Array<{ value: RiskTreatment; label: string; description: string }> = [
  { value: "mitigate", label: "Mitigate", description: "Apply controls to reduce likelihood or impact." },
  { value: "accept", label: "Accept", description: "Acknowledge and accept the residual risk." },
  { value: "transfer", label: "Transfer", description: "Shift exposure via insurance or contracts." },
  { value: "avoid", label: "Avoid", description: "Stop the activity that creates the risk." },
];

function Seg({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="inline-flex gap-1">
      {LEVELS.map((l) => (
        <button key={l} type="button" onClick={() => onChange(l)} className={`tnum size-9 rounded-control border text-[13px] font-medium ${value === l ? "border-transparent bg-accent text-accent-fg" : "border-default bg-surface text-secondary hover:bg-surface-2"}`}>{l}</button>
      ))}
    </div>
  );
}

export default function NewRiskModal() {
  const navigate = useNavigate();
  const people = useEntitiesStore((s) => s.people);
  const controls = useEntitiesStore((s) => s.controls);
  const currentUserId = useEntitiesStore((s) => s.currentUserId);
  const addRisk = useEntitiesStore((s) => s.addRisk);
  const draft = useDraftStore((s) => s.riskDraft);
  const set = useDraftStore((s) => s.setRiskDraft);
  const init = useDraftStore((s) => s.initRiskDraft);
  const reset = useDraftStore((s) => s.resetRiskDraft);
  const toast = useToast();

  useEffect(() => init(currentUserId), [init, currentUserId]);
  if (!draft) return null;

  const ownerOptions: ComboboxOption[] = people.map((p) => ({ value: p.id, label: p.name, description: p.title, icon: <Avatar name={p.name} size="xs" decorative /> }));
  const controlOptions: ComboboxOption[] = controls.map((c) => ({ value: c.id, label: `${c.code} — ${c.name}` }));
  const inherent = draft.likelihood * draft.impact;
  const close = () => navigate("/app/risks");

  const valid = (step: number): boolean => {
    if (step === 0) return draft.title.trim().length > 0;
    if (step === 2) {
      if (!draft.treatmentPlan.trim()) return false;
      if (draft.treatment === "transfer") return !!draft.transferProvider.trim();
      if (draft.treatment === "accept") return !!draft.acceptanceRationale.trim();
      if (draft.treatment === "avoid") return !!draft.avoidancePlan.trim();
    }
    return true;
  };

  const submit = () => {
    const id = addRisk({
      title: draft.title.trim(), description: draft.description.trim() || `${draft.title.trim()}.`, ownerId: draft.ownerId,
      category: draft.category, likelihood: draft.likelihood, impact: draft.impact, treatment: draft.treatment,
      treatmentPlan: draft.treatmentPlan.trim(), linkedControlIds: draft.linkedControlIds, nextReview: new Date(draft.nextReview).toISOString(),
      ...(draft.treatment === "transfer" ? { transferProvider: draft.transferProvider } : {}),
      ...(draft.treatment === "accept" ? { acceptanceRationale: draft.acceptanceRationale } : {}),
      ...(draft.treatment === "avoid" ? { avoidancePlan: draft.avoidancePlan } : {}),
    });
    reset();
    toast.success("Risk created", `${draft.title.trim()} was added to the register.`);
    navigate(`/app/risks?drawer=risk:${id}`);
  };

  const step = draft.step;
  return (
    <Dialog open onClose={close} title="New risk" size="xl"
      footer={
        <>
          <Button variant="ghost" onClick={step === 0 ? close : () => set({ step: step - 1 })}>{step === 0 ? "Cancel" : "Back"}</Button>
          {step < 3 ? <Button variant="primary" disabled={!valid(step)} onClick={() => set({ step: step + 1 })}>Continue</Button>
            : <Button variant="primary" onClick={submit}>Create risk</Button>}
        </>
      }
    >
      <div className="mb-4 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <span className={`grid size-5 place-items-center rounded-full text-[11px] font-semibold ${i < step ? "bg-success text-white" : i === step ? "bg-accent text-accent-fg" : "bg-surface-2 text-tertiary"}`}>{i < step ? <Check className="size-3" /> : i + 1}</span>
            <span className={`text-[12px] ${i === step ? "font-medium text-primary" : "text-tertiary"}`}>{s}</span>
            {i < STEPS.length - 1 && <span className="h-px w-4 bg-subtle" />}
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="space-y-4">
          <label className="block space-y-1"><span className="overline text-tertiary">Risk title</span><Input value={draft.title} onChange={(e) => set({ title: e.target.value })} placeholder="e.g. Over-privileged service accounts" autoFocus /></label>
          <label className="block space-y-1"><span className="overline text-tertiary">Description</span><Textarea value={draft.description} onChange={(e) => set({ description: e.target.value })} /></label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block space-y-1"><span className="overline text-tertiary">Category</span><Select options={CATEGORIES.map((c) => ({ value: c, label: c }))} value={draft.category} onChange={(e) => set({ category: e.target.value })} /></label>
            <label className="block space-y-1"><span className="overline text-tertiary">Owner</span><Combobox ariaLabel="Owner" value={draft.ownerId} options={ownerOptions} onChange={(v) => set({ ownerId: v })} /></label>
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="space-y-4">
          <div className="space-y-1.5"><span className="overline text-tertiary">Likelihood (1–5)</span><Seg value={draft.likelihood} onChange={(n) => set({ likelihood: n })} /></div>
          <div className="space-y-1.5"><span className="overline text-tertiary">Impact (1–5)</span><Seg value={draft.impact} onChange={(n) => set({ impact: n })} /></div>
          <div className="rounded-control border border-subtle bg-surface-2 p-3 text-[13px]"><span className="text-secondary">Inherent score</span> <span className="tnum font-semibold text-primary">{inherent}</span> <span className="text-tertiary">· {riskBand(inherent)}</span></div>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-4">
          <RadioGroup label="Treatment" value={draft.treatment} onChange={(v) => set({ treatment: v })} options={TREATMENTS} />
          <label className="block space-y-1"><span className="overline text-tertiary">Treatment plan</span><Textarea value={draft.treatmentPlan} onChange={(e) => set({ treatmentPlan: e.target.value })} placeholder="How will this risk be treated?" /></label>
          {draft.treatment === "transfer" && <label className="block space-y-1"><span className="overline text-tertiary">Transfer provider</span><Input value={draft.transferProvider} onChange={(e) => set({ transferProvider: e.target.value })} placeholder="e.g. Coalition Cyber Insurance" /></label>}
          {draft.treatment === "accept" && <label className="block space-y-1"><span className="overline text-tertiary">Acceptance rationale</span><Textarea value={draft.acceptanceRationale} onChange={(e) => set({ acceptanceRationale: e.target.value })} /></label>}
          {draft.treatment === "avoid" && <label className="block space-y-1"><span className="overline text-tertiary">Avoidance plan</span><Textarea value={draft.avoidancePlan} onChange={(e) => set({ avoidancePlan: e.target.value })} /></label>}
          <div className="space-y-1">
            <span className="overline text-tertiary">Linked controls</span>
            <Combobox ariaLabel="Add a linked control" value={null} placeholder="Add a control…" options={controlOptions} onChange={(v) => set({ linkedControlIds: draft.linkedControlIds.includes(v) ? draft.linkedControlIds : [...draft.linkedControlIds, v] })} />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {draft.linkedControlIds.map((id) => {
                const c = controls.find((x) => x.id === id);
                return <span key={id} className="inline-flex items-center gap-1 rounded-chip bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-secondary">{c?.code}<button type="button" aria-label="Remove" onClick={() => set({ linkedControlIds: draft.linkedControlIds.filter((x) => x !== id) })}><X className="size-3" /></button></span>;
              })}
            </div>
          </div>
          <label className="block space-y-1"><span className="overline text-tertiary">Next review</span><input type="date" value={draft.nextReview} onChange={(e) => set({ nextReview: e.target.value })} className="h-8 rounded-control border border-default bg-surface px-2 text-[13px] text-primary" /></label>
        </div>
      )}
      {step === 3 && (
        <dl className="space-y-2 text-[13px]">
          {[["Title", draft.title], ["Category", draft.category], ["Owner", people.find((p) => p.id === draft.ownerId)?.name ?? "—"], ["Likelihood × Impact", `${draft.likelihood} × ${draft.impact} (score ${inherent}, ${riskBand(inherent)})`], ["Treatment", draft.treatment], ["Linked controls", String(draft.linkedControlIds.length)], ["Next review", draft.nextReview]].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-subtle pb-1.5"><dt className="text-tertiary">{k}</dt><dd className="text-right font-medium text-primary">{v}</dd></div>
          ))}
        </dl>
      )}
    </Dialog>
  );
}
