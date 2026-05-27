import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Dialog, Input, Select, Textarea } from "../../components/ui";
import { useEntitiesStore, useUiStore } from "../../stores";

interface DraftRisk {
  title: string;
  description: string;
  likelihood: number;
  impact: number;
  treatment: "mitigate" | "accept" | "transfer" | "avoid";
  treatmentPlan: string;
  framework: "soc2" | "iso27001" | "hipaa" | "gdpr" | "pci_dss";
}

const key = "helix-risk-draft";

function loadDraft(): DraftRisk {
  const raw = localStorage.getItem(key);
  if (!raw) {
    return {
      title: "",
      description: "",
      likelihood: 3,
      impact: 3,
      treatment: "mitigate",
      treatmentPlan: "",
      framework: "soc2"
    };
  }
  return JSON.parse(raw) as DraftRisk;
}

export function RiskNewWizardModal() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<DraftRisk>(() => loadDraft());
  const createRisk = useEntitiesStore((state) => state.createRisk);
  const controlsMap = useEntitiesStore((state) => state.controls);
  const controls = useMemo(() => Object.values(controlsMap), [controlsMap]);
  const nextCode = `RSK-${(Object.keys(useEntitiesStore.getState().risks).length + 3300).toString().padStart(4, "0")}`;
  const score = useMemo(() => draft.likelihood * draft.impact, [draft.impact, draft.likelihood]);
  const valid =
    (step === 0 && Boolean(draft.title.trim()) && Boolean(draft.description.trim())) ||
    (step === 1 && draft.likelihood > 0 && draft.impact > 0) ||
    (step === 2 && Boolean(draft.treatmentPlan.trim())) ||
    step === 3;

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(draft));
  }, [draft]);

  return (
    <Dialog open title="New risk" onClose={() => navigate("/app/risks")}>
      <div className="mb-3 text-xs text-[var(--text-secondary)]">Step {step + 1} of 4: {["Identify", "Assess", "Treat", "Review"][step]}</div>
      {step === 0 ? (
        <div className="space-y-3">
          <Input value={draft.title} onChange={(event) => setDraft((prev) => ({ ...prev, title: event.target.value }))} placeholder="Risk title" />
          <Textarea value={draft.description} onChange={(event) => setDraft((prev) => ({ ...prev, description: event.target.value }))} placeholder="Describe the risk" />
          <Select value={draft.framework} onChange={(event) => setDraft((prev) => ({ ...prev, framework: event.target.value as DraftRisk["framework"] }))}>
            <option value="soc2">SOC 2</option>
            <option value="iso27001">ISO 27001</option>
            <option value="hipaa">HIPAA</option>
            <option value="gdpr">GDPR</option>
            <option value="pci_dss">PCI-DSS</option>
          </Select>
        </div>
      ) : null}
      {step === 1 ? (
        <div className="space-y-3">
          <label className="text-sm">
            Likelihood
            <Input type="number" min={1} max={5} value={draft.likelihood} onChange={(event) => setDraft((prev) => ({ ...prev, likelihood: Number(event.target.value) }))} />
          </label>
          <label className="text-sm">
            Impact
            <Input type="number" min={1} max={5} value={draft.impact} onChange={(event) => setDraft((prev) => ({ ...prev, impact: Number(event.target.value) }))} />
          </label>
          <div className="text-sm">Inherent score: {score}</div>
        </div>
      ) : null}
      {step === 2 ? (
        <div className="space-y-3">
          <Select value={draft.treatment} onChange={(event) => setDraft((prev) => ({ ...prev, treatment: event.target.value as DraftRisk["treatment"] }))}>
            <option value="mitigate">Mitigate</option>
            <option value="accept">Accept</option>
            <option value="transfer">Transfer</option>
            <option value="avoid">Avoid</option>
          </Select>
          <Textarea value={draft.treatmentPlan} onChange={(event) => setDraft((prev) => ({ ...prev, treatmentPlan: event.target.value }))} placeholder="Treatment plan" />
          {draft.treatment === "transfer" ? <Input placeholder="Insurer or transfer target" /> : null}
        </div>
      ) : null}
      {step === 3 ? (
        <div className="space-y-2 text-sm">
          <div><strong>Title:</strong> {draft.title}</div>
          <div><strong>Framework:</strong> {draft.framework}</div>
          <div><strong>Score:</strong> {score}</div>
          <div><strong>Treatment:</strong> {draft.treatment}</div>
          <div><strong>Plan:</strong> {draft.treatmentPlan}</div>
        </div>
      ) : null}
      <div className="mt-4 flex justify-between">
        <Button variant="secondary" onClick={() => (step === 0 ? navigate("/app/risks") : setStep((prev) => prev - 1))}>
          {step === 0 ? "Cancel" : "Back"}
        </Button>
        {step < 3 ? (
          <Button disabled={!valid} onClick={() => setStep((prev) => prev + 1)}>
            Next
          </Button>
        ) : (
          <Button
            onClick={() => {
              const now = new Date().toISOString();
              createRisk({
                id: nextCode,
                code: nextCode,
                title: draft.title,
                description: draft.description,
                ownerId: "PER-001",
                linkedControlIds: controls.slice(0, 2).map((control) => control.id),
                framework: draft.framework,
                likelihood: draft.likelihood as 1 | 2 | 3 | 4 | 5,
                impact: draft.impact as 1 | 2 | 3 | 4 | 5,
                inherentScore: score,
                residualScore: Math.max(1, score - 1),
                treatment: draft.treatment,
                treatmentPlan: draft.treatmentPlan,
                mitigatingActions: [],
                status: "identified",
                nextReviewAt: now,
                comments: [],
                createdAt: now,
                updatedAt: now,
                createdBy: "PER-001",
                activity: []
              });
              localStorage.removeItem(key);
              useUiStore.getState().addToast({ title: "Risk created", message: `${nextCode} added to register.`, variant: "success" });
              navigate("/app/risks");
            }}
          >
            Create risk
          </Button>
        )}
      </div>
    </Dialog>
  );
}
