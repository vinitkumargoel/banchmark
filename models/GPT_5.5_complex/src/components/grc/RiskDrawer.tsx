import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { useEntitiesStore } from "../../stores/entities";
import { CommentBox, CommentList } from "./CommentBox";
import { PersonName } from "./PersonName";
import { RiskStatusBadge } from "./StatusPills";
import { Button, Drawer, Input, Tabs, Textarea } from "../ui";

export function RiskDrawer({ riskId }: { riskId: string | null }) {
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState("overview");
  const risk = useEntitiesStore((state) => riskId ? state.risks[riskId] : undefined);
  const controls = useEntitiesStore((state) => state.controls);
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const updateTreatment = useEntitiesStore((state) => state.updateRiskTreatment);
  const addComment = useEntitiesStore((state) => state.addRiskComment);
  const [plan, setPlan] = useState(risk?.treatmentPlan ?? "");
  const close = () => {
    params.delete("drawer");
    setParams(params, { replace: true });
  };
  if (!risk) return null;
  return (
    <Drawer open title={`${risk.id} · ${risk.title}`} onClose={close}>
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2"><RiskStatusBadge status={risk.status} /><PersonName id={risk.ownerId} /><span className="tabular">L{risk.likelihood} × I{risk.impact}</span></div>
        <Tabs value={tab} onChange={setTab} tabs={["overview", "treatment", "linked", "activity", "comments"].map((value) => ({ value, label: value === "linked" ? "Linked controls" : value[0]?.toUpperCase() + value.slice(1) }))} />
        {tab === "overview" ? <div className="grid gap-2 text-sm"><p>{risk.treatmentPlan}</p><p>Residual score: <strong>{risk.residualScore}</strong></p><p>Treatment: {risk.treatment}</p></div> : null}
        {tab === "treatment" ? <div className="grid gap-3"><Textarea value={plan} onChange={(event) => setPlan(event.target.value)} /><Button onClick={() => updateTreatment(risk.id, plan)}>Save treatment</Button>{risk.actions.map((action) => <div key={action.id} className="grid gap-1 rounded border border-[var(--border-subtle)] p-2"><Input defaultValue={action.title} /><div className="text-xs text-[var(--text-secondary)]"><PersonName id={action.assigneeId} /> · due {new Date(action.dueDate).toLocaleDateString()}</div></div>)}</div> : null}
        {tab === "linked" ? <div className="grid gap-2">{risk.linkedControlIds.map((id) => <div key={id} className="rounded border border-[var(--border-subtle)] p-2"><code>{id}</code> {controls[id]?.name}</div>)}</div> : null}
        {tab === "activity" ? <div className="grid gap-2">{risk.activity.map((event) => <div key={event.id} className="border-l-2 border-[var(--border)] pl-3 text-sm"><strong>{event.action}</strong><p>{event.detail}</p></div>)}</div> : null}
        {tab === "comments" ? <div className="grid gap-3"><CommentList comments={risk.comments} people={people} /><CommentBox people={people} onSubmit={(comment) => addComment(risk.id, comment)} /></div> : null}
      </div>
    </Drawer>
  );
}
