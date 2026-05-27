import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Drawer, Tabs, Badge, Button } from "../../components/ui";
import { SeverityBadge, StatusBadge } from "../../components/grc";
import { useEntitiesStore } from "../../stores";

interface RiskDrawerProps {
  riskId: string | null;
  onClose: () => void;
}

export function RiskDrawer({ riskId, onClose }: RiskDrawerProps) {
  const [tab, setTab] = useState("overview");
  const risk = useEntitiesStore((state) => (riskId ? state.risks[riskId] : null));
  const controls = useEntitiesStore((state) => state.controls);
  const people = useEntitiesStore((state) => state.people);
  const toggleAction = useEntitiesStore((state) => state.upsertRiskAction);
  if (!risk) return null;
  return (
    <Drawer open={Boolean(riskId)} title={`${risk.code} · ${risk.title}`} onClose={onClose}>
      <div className="mb-3 flex items-center gap-2">
        <StatusBadge status={risk.status} />
        <SeverityBadge score={risk.residualScore} />
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { key: "overview", label: "Overview" },
          { key: "treatment", label: "Treatment" },
          { key: "controls", label: "Linked controls" },
          { key: "activity", label: "Activity" },
          { key: "comments", label: "Comments" }
        ]}
      />
      {tab === "overview" ? (
        <div className="mt-3 space-y-2 text-sm">
          <div>{risk.description}</div>
          <div>Owner: {people[risk.ownerId]?.name}</div>
          <div>Likelihood × Impact: {risk.likelihood} × {risk.impact}</div>
          <div>Next review: {new Date(risk.nextReviewAt).toLocaleDateString()}</div>
        </div>
      ) : null}
      {tab === "treatment" ? (
        <div className="mt-3 space-y-2">
          <p className="text-sm">{risk.treatmentPlan}</p>
          {risk.mitigatingActions.map((action) => (
            <div key={action.id} className="rounded-[6px] border border-[var(--border-subtle)] p-2 text-sm">
              <div className="flex items-center justify-between">
                <span>{action.title}</span>
                <Badge tone={action.done ? "success" : "warning"}>{action.done ? "Done" : "Open"}</Badge>
              </div>
              <div className="text-xs text-[var(--text-secondary)]">{people[action.assigneeId]?.name} · due {new Date(action.dueAt).toLocaleDateString()}</div>
              <Button className="mt-2" variant="secondary" onClick={() => toggleAction(risk.id, action.id, !action.done, "PER-001")}>
                Mark {action.done ? "open" : "done"}
              </Button>
            </div>
          ))}
        </div>
      ) : null}
      {tab === "controls" ? (
        <div className="mt-3 space-y-2 text-sm">
          {risk.linkedControlIds.map((id) => (
            <div key={id} className="rounded-[6px] border border-[var(--border-subtle)] p-2">
              <div>{id}</div>
              <div className="text-xs text-[var(--text-secondary)]">{controls[id]?.name}</div>
            </div>
          ))}
        </div>
      ) : null}
      {tab === "activity" ? (
        <div className="mt-3 space-y-2 text-sm">
          {risk.activity.slice(0, 20).map((event) => (
            <div key={event.id} className="rounded-[6px] border border-[var(--border-subtle)] p-2">
              <div>{event.action}</div>
              <div className="text-xs text-[var(--text-secondary)]">{formatDistanceToNow(new Date(event.at), { addSuffix: true })}</div>
            </div>
          ))}
        </div>
      ) : null}
      {tab === "comments" ? <div className="mt-3 text-sm text-[var(--text-secondary)]">Threaded comments surface here.</div> : null}
    </Drawer>
  );
}
