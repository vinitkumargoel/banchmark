import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { HeatMap } from "../../components/charts/HeatMap";
import { RiskDrawer } from "../../components/grc/RiskDrawer";
import { PersonName } from "../../components/grc/PersonName";
import { RiskStatusBadge } from "../../components/grc/StatusPills";
import { Button, DataTable, Dialog, EmptyState, FilterBar, SavedViewsTabs, Select, Textarea, type Column } from "../../components/ui";
import { DevErrorButton } from "../../components/layout/DevErrorButton";
import { useDebounced } from "../../hooks/useDebounced";
import { useUrlState } from "../../hooks/useUrlState";
import { useEntitiesStore } from "../../stores/entities";
import { useUiStore } from "../../stores/ui";
import type { Risk } from "../../types/domain";

export default function RisksPage() {
  const [url, setUrl] = useUrlState("table");
  const [params, setParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks)));
  const createRisk = useEntitiesStore((state) => state.createRisk);
  const draft = useUiStore((state) => state.riskDraft);
  const updateDraft = useUiStore((state) => state.updateRiskDraft);
  const clearDraft = useUiStore((state) => state.clearRiskDraft);
  const navigate = useNavigate();
  const q = useDebounced(url.q);
  const rows = useMemo(() => risks.filter((risk) => matches(risk, q, url.filters)), [risks, q, url.filters]);
  const columns: Column<Risk>[] = [
    { id: "id", header: "ID", render: (risk) => <code>{risk.id}</code>, sortValue: (risk) => risk.id },
    { id: "title", header: "Title", render: (risk) => risk.title, sortValue: (risk) => risk.title },
    { id: "owner", header: "Owner", render: (risk) => <PersonName id={risk.ownerId} />, sortValue: (risk) => risk.ownerId },
    { id: "score", header: "Score", render: (risk) => `${risk.likelihood} × ${risk.impact} / ${risk.residualScore}`, sortValue: (risk) => risk.residualScore },
    { id: "treatment", header: "Treatment", render: (risk) => risk.treatment, sortValue: (risk) => risk.treatment },
    { id: "status", header: "Status", render: (risk) => <RiskStatusBadge status={risk.status} />, sortValue: (risk) => risk.status },
    { id: "review", header: "Next review", render: (risk) => new Date(risk.nextReview).toLocaleDateString(), sortValue: (risk) => risk.nextReview },
  ];
  const drawer = params.get("drawer")?.startsWith("risk:") ? params.get("drawer")?.replace("risk:", "") ?? null : null;
  return (
    <div className="page">
      <DevErrorButton />
      <div className="flex items-center justify-between"><h1 className="page-title">Risks</h1><Button variant="primary" onClick={() => navigate("/app/risks/new")}>New risk</Button></div>
      <SavedViewsTabs page="risks" active={new URLSearchParams(url.filters).toString()} views={[{ name: "All", query: "" }, { name: "Mitigating", query: "status=mitigating" }, { name: "High score", query: "severity=high" }]} onSelect={(query) => setUrl({ filters: Object.fromEntries(new URLSearchParams(query)) })} />
      <FilterBar search={url.q} onSearch={(value) => setUrl({ q: value })} filters={[{ key: "status", label: "Status", value: url.filters.status ?? "", options: ["identified", "assessed", "mitigating", "accepted", "closed"].map((value) => ({ value, label: value })) }, { key: "severity", label: "Severity", value: url.filters.severity ?? "", options: [{ value: "high", label: "High+" }, { value: "low", label: "Low" }] }]} onFilter={(key, value) => setUrl({ filters: { [key]: value } })} />
      <div className="flex gap-2"><Button size="sm" variant={url.view === "table" ? "primary" : "secondary"} onClick={() => setUrl({ view: "table" })}>Table</Button><Button size="sm" variant={url.view === "heat" ? "primary" : "secondary"} onClick={() => setUrl({ view: "heat" })}>Heat map</Button></div>
      {rows.length === 0 ? <EmptyState title="No risks match this register view" body="Adjust status, owner, framework, or severity filters." /> : url.view === "heat" ? <HeatMap risks={rows} onCellClick={(likelihood, impact) => setUrl({ filters: { likelihood: String(likelihood), impact: String(impact) } })} /> : <DataTable rows={rows} columns={columns} getId={(risk) => risk.id} sort={url.sort} onSort={(sort) => setUrl({ sort })} onRowClick={(risk) => { params.set("drawer", `risk:${risk.id}`); setParams(params, { replace: true }); }} />}
      <Dialog open={location.pathname.endsWith("/new")} title="New risk" onClose={() => navigate("/app/risks")}><Wizard step={step} setStep={setStep} draft={draft} update={updateDraft} submit={() => { createRisk({ title: draft.title, ownerId: draft.ownerId, frameworkKey: draft.frameworkKey === "iso27001" ? "iso27001" : "soc2", likelihood: draft.likelihood, impact: draft.impact, treatment: draft.treatment, treatmentPlan: draft.treatmentPlan }); clearDraft(); navigate("/app/risks"); }} /></Dialog>
      <RiskDrawer riskId={drawer} />
    </div>
  );
}

function Wizard({ step, setStep, draft, update, submit }: { step: number; setStep: (step: number) => void; draft: ReturnType<typeof useUiStore.getState>["riskDraft"]; update: ReturnType<typeof useUiStore.getState>["updateRiskDraft"]; submit: () => void }) {
  const valid = draft.title.trim().length > 3 && draft.treatmentPlan.trim().length > 3;
  return <div className="grid gap-3"><div className="label">{["Identify", "Assess", "Treat", "Review"][step]}</div>{step === 0 ? <input className="h-9 rounded border border-[var(--border)] bg-[var(--bg-surface)] px-3" value={draft.title} onChange={(event) => update({ title: event.target.value })} placeholder="Risk title" /> : null}{step === 1 ? <div className="grid grid-cols-2 gap-2"><Select value={String(draft.likelihood)} onChange={(event) => update({ likelihood: Number(event.target.value) })}>{[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</Select><Select value={String(draft.impact)} onChange={(event) => update({ impact: Number(event.target.value) })}>{[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</Select></div> : null}{step === 2 ? <div className="grid gap-2"><Select value={draft.treatment} onChange={(event) => update({ treatment: event.target.value === "accept" ? "accept" : event.target.value === "transfer" ? "transfer" : event.target.value === "avoid" ? "avoid" : "mitigate" })}><option value="mitigate">Mitigate</option><option value="accept">Accept</option><option value="transfer">Transfer</option><option value="avoid">Avoid</option></Select><Textarea value={draft.treatmentPlan} onChange={(event) => update({ treatmentPlan: event.target.value })} /></div> : null}{step === 3 ? <p className="text-sm">Create {draft.title} with score {draft.likelihood * draft.impact} and treatment {draft.treatment}.</p> : null}<div className="flex justify-between"><Button disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>{step < 3 ? <Button disabled={step === 0 && draft.title.length < 4} onClick={() => setStep(step + 1)}>Next</Button> : <Button variant="primary" disabled={!valid} onClick={submit}>Create risk</Button>}</div></div>;
}

function matches(risk: Risk, q: string, filters: Record<string, string>): boolean {
  if (q && !`${risk.id} ${risk.title}`.toLowerCase().includes(q.toLowerCase())) return false;
  if (filters.status && risk.status !== filters.status) return false;
  if (filters.severity === "high" && risk.residualScore < 12) return false;
  if (filters.likelihood && risk.likelihood !== Number(filters.likelihood)) return false;
  if (filters.impact && risk.impact !== Number(filters.impact)) return false;
  return true;
}
