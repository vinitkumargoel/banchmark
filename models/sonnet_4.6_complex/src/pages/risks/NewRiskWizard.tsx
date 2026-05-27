import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog } from "../../components/ui/Dialog";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { RadioGroup } from "../../components/ui/RadioGroup";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";
import { useToast } from "../../components/ui/Toast";
import type { RiskSeverity, RiskTreatment } from "../../types";
import { clsx } from "clsx";

const STEPS = ["Identify", "Assess", "Treat", "Review"];

const CATEGORY_OPTIONS = [
  { value: "", label: "Select category..." },
  { value: "Cyber Threat", label: "Cyber Threat" },
  { value: "Application Security", label: "Application Security" },
  { value: "Third Party", label: "Third Party" },
  { value: "Insider Threat", label: "Insider Threat" },
  { value: "Infrastructure", label: "Infrastructure" },
  { value: "Cloud Security", label: "Cloud Security" },
  { value: "Regulatory", label: "Regulatory" },
  { value: "Business Continuity", label: "Business Continuity" },
  { value: "Operational", label: "Operational" },
  { value: "Data Protection", label: "Data Protection" },
  { value: "Physical Security", label: "Physical Security" },
  { value: "Supply Chain", label: "Supply Chain" },
];

const SCALE_OPTIONS = [
  { value: "1", label: "1 – Very Low" },
  { value: "2", label: "2 – Low" },
  { value: "3", label: "3 – Medium" },
  { value: "4", label: "4 – High" },
  { value: "5", label: "5 – Very High" },
];

const TREATMENT_OPTIONS = [
  { value: "mitigate", label: "Mitigate", description: "Implement controls to reduce the risk" },
  { value: "accept", label: "Accept", description: "Acknowledge and accept the risk as is" },
  { value: "transfer", label: "Transfer", description: "Transfer risk via insurance or third party" },
  { value: "avoid", label: "Avoid", description: "Eliminate the activity causing the risk" },
];

interface FormData {
  title: string;
  description: string;
  category: string;
  ownerId: string;
  likelihood: string;
  impact: string;
  treatment: RiskTreatment;
  treatmentPlan: string;
  dueDate: string;
}

export default function NewRiskWizard() {
  const navigate = useNavigate();
  const { addRisk } = useEntitiesStore();
  const addToast = useToast();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<FormData>({
    title: "", description: "", category: "",
    ownerId: PEOPLE[0]?.id ?? "",
    likelihood: "3", impact: "3",
    treatment: "mitigate", treatmentPlan: "", dueDate: "",
  });

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
  }

  function validateStep(): boolean {
    const errs: Record<string, string> = {};
    if (step === 0) {
      if (!form.title.trim()) errs["title"] = "Title is required";
      if (!form.category) errs["category"] = "Category is required";
      if (!form.description.trim()) errs["description"] = "Description is required";
    } else if (step === 2) {
      if (!form.treatmentPlan.trim()) errs["treatmentPlan"] = "Treatment plan is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleNext() {
    if (!validateStep()) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function handleBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  function getSeverity(): RiskSeverity {
    const score = parseInt(form.likelihood) * parseInt(form.impact);
    if (score >= 20) return "critical";
    if (score >= 12) return "high";
    if (score >= 6) return "medium";
    return "low";
  }

  function handleSubmit() {
    addRisk({
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      status: "identified",
      severity: getSeverity(),
      likelihood: parseInt(form.likelihood) as 1|2|3|4|5,
      impact: parseInt(form.impact) as 1|2|3|4|5,
      riskScore: parseInt(form.likelihood) * parseInt(form.impact),
      ownerId: form.ownerId,
      treatment: form.treatment,
      treatmentPlan: form.treatmentPlan,
      linkedControlIds: [],
      dueDate: form.dueDate || null,
      createdBy: form.ownerId,
    });
    addToast({ title: "Risk created", variant: "success" });
    navigate("/app/risks");
  }

  const score = parseInt(form.likelihood) * parseInt(form.impact);
  const severity = getSeverity();

  return (
    <Dialog
      open
      onClose={() => navigate("/app/risks")}
      title="New Risk"
      description="Document a new risk in the risk register."
      size="md"
    >
      {/* Steps indicator */}
      <div className="flex items-center px-5 py-3 gap-2 border-b border-[var(--border-subtle)]">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={clsx(
              "w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center",
              i < step ? "bg-[var(--success-fg)] text-white" :
              i === step ? "bg-[var(--accent)] text-[var(--accent-fg)]" :
              "bg-[var(--bg-surface-2)] text-[var(--text-tertiary)]"
            )}>
              {i < step ? "✓" : i + 1}
            </div>
            <span className={clsx("text-xs", i === step ? "text-[var(--text-primary)] font-medium" : "text-[var(--text-tertiary)]")}>{s}</span>
            {i < STEPS.length - 1 && <div className="w-8 h-px bg-[var(--border)]" />}
          </div>
        ))}
      </div>

      <div className="p-5 space-y-4 min-h-[280px]">
        {step === 0 && (
          <>
            <Input label="Risk Title" value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Ransomware Attack on Production" error={errors["title"]} required fullWidth />
            <Select label="Category" value={form.category} onChange={(e) => update("category", e.target.value)} options={CATEGORY_OPTIONS} error={errors["category"]} required fullWidth />
            <Textarea label="Description" value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="Describe the risk scenario..." error={errors["description"]} required fullWidth rows={3} />
            <Select label="Owner" value={form.ownerId} onChange={(e) => update("ownerId", e.target.value)} options={PEOPLE.map((p) => ({ value: p.id, label: p.name }))} required fullWidth />
          </>
        )}

        {step === 1 && (
          <>
            <Select label="Likelihood (1–5)" value={form.likelihood} onChange={(e) => update("likelihood", e.target.value)} options={SCALE_OPTIONS} fullWidth />
            <Select label="Impact (1–5)" value={form.impact} onChange={(e) => update("impact", e.target.value)} options={SCALE_OPTIONS} fullWidth />
            <div className="rounded-[6px] bg-[var(--bg-surface-2)] p-4 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-tertiary)] mb-1">Risk Score</p>
              <p className="text-2xl font-bold text-[var(--text-primary)]">{score}</p>
              <p className={clsx(
                "text-xs font-medium capitalize mt-1",
                severity === "critical" ? "text-[var(--danger-fg)]" :
                severity === "high" ? "text-[var(--severity-high)]" :
                severity === "medium" ? "text-[var(--warning-fg)]" :
                "text-[var(--success-fg)]"
              )}>
                {severity} severity
              </p>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <RadioGroup
              label="Treatment Type"
              options={TREATMENT_OPTIONS}
              value={form.treatment}
              onChange={(v) => update("treatment", v)}
            />
            <Textarea
              label="Treatment Plan"
              value={form.treatmentPlan}
              onChange={(e) => update("treatmentPlan", e.target.value)}
              placeholder="Describe how this risk will be treated..."
              error={errors["treatmentPlan"]}
              required
              fullWidth
              rows={4}
            />
            <Input label="Due Date" type="date" value={form.dueDate} onChange={(e) => update("dueDate", e.target.value)} fullWidth />
          </>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Review Risk Details</h3>
            {[
              ["Title", form.title],
              ["Category", form.category],
              ["Severity", `${severity} (score: ${score})`],
              ["Treatment", form.treatment],
              ["Owner", PEOPLE.find((p) => p.id === form.ownerId)?.name ?? "—"],
              ...(form.dueDate ? [["Due Date", form.dueDate] as [string, string]] : []),
            ].map(([label, value]) => (
              <div key={label} className="flex items-start gap-3 py-2 border-b border-[var(--border-subtle)] last:border-0">
                <span className="w-28 text-xs font-medium text-[var(--text-tertiary)] shrink-0">{label}</span>
                <span className="text-sm text-[var(--text-primary)] capitalize">{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="px-5 py-4 border-t border-[var(--border-subtle)] flex items-center gap-2">
        <Button variant="ghost" onClick={() => navigate("/app/risks")}>Cancel</Button>
        <div className="ml-auto flex items-center gap-2">
          {step > 0 && <Button variant="secondary" onClick={handleBack}>Back</Button>}
          {step < STEPS.length - 1 ? (
            <Button onClick={handleNext}>Next</Button>
          ) : (
            <Button onClick={handleSubmit}>Create Risk</Button>
          )}
        </div>
      </div>
    </Dialog>
  );
}
