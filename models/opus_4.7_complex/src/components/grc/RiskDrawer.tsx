// file: src/components/grc/RiskDrawer.tsx
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Drawer, Tabs, Select, Avatar, Checkbox, Badge } from "@/components/ui";
import { StatusBadge } from "./StatusBadge";
import { ActivityTimeline } from "./ActivityTimeline";
import { CommentsThread } from "./CommentsThread";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useTrackRecent } from "@/hooks/useTrackRecent";
import { riskStatusMeta } from "@/lib/status";
import { riskBand } from "@/lib/risk";
import { formatDate } from "@/lib/format";
import type { RiskStatus } from "@/types/enums";

const TABS = [
  { value: "overview", label: "Overview" },
  { value: "treatment", label: "Treatment" },
  { value: "controls", label: "Linked controls" },
  { value: "activity", label: "Activity" },
  { value: "comments", label: "Comments" },
];
const STATUS_OPTS = (["identified", "assessed", "mitigating", "accepted", "closed"] as RiskStatus[]).map((s) => ({ value: s, label: riskStatusMeta(s).label }));
const BAND_TONE = { critical: "danger", high: "warning", medium: "info", low: "success" } as const;

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1"><p className="overline text-tertiary">{label}</p><div className="text-[13px] text-secondary">{children}</div></div>;
}

export function RiskDrawer({ riskId, onClose }: { riskId: string | null; onClose: () => void }) {
  const [tab, setTab] = useState("overview");
  const risk = useEntitiesStore((s) => s.risks.find((r) => r.id === riskId));
  const controls = useEntitiesStore((s) => s.controls);
  const people = useEntitiesStore((s) => s.people);
  const setStatus = useEntitiesStore((s) => s.setRiskStatus);
  const toggleAction = useEntitiesStore((s) => s.toggleMitigatingAction);
  const addComment = useEntitiesStore((s) => s.addRiskComment);
  const peopleMap = usePeopleMap();
  useTrackRecent(risk ? { type: "risk", id: risk.id, label: risk.code, title: risk.title } : null);
  const linked = useMemo(() => (risk ? controls.filter((c) => risk.linkedControlIds.includes(c.id)) : []), [risk, controls]);
  const owner = risk ? peopleMap.get(risk.ownerId) : undefined;

  return (
    <Drawer open={risk != null} onClose={onClose} width={580} title={risk?.code}
      headerAccessory={risk && <span className="flex items-center gap-2"><StatusBadge meta={riskStatusMeta(risk.status)} />{owner && <Avatar name={owner.name} size="xs" decorative />}</span>}>
      {risk && (
        <div className="flex h-full flex-col">
          <div className="px-4 pt-3">
            <h3 className="text-sm font-semibold text-primary">{risk.title}</h3>
            <div className="mt-3"><Tabs items={TABS} value={tab} onChange={setTab} /></div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {tab === "overview" && (
              <div className="space-y-4">
                <Field label="Description">{risk.description}</Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Category">{risk.category}</Field>
                  <Field label="Status"><Select options={STATUS_OPTS} value={risk.status} onChange={(e) => setStatus(risk.id, e.target.value as RiskStatus)} /></Field>
                  <Field label="Likelihood × Impact"><span className="tnum">{risk.likelihood} × {risk.impact}</span></Field>
                  <Field label="Next review">{formatDate(risk.nextReview)}</Field>
                  <Field label="Inherent score"><Badge tone={BAND_TONE[riskBand(risk.inherentScore)]}>{risk.inherentScore}</Badge></Field>
                  <Field label="Residual score"><Badge tone={BAND_TONE[riskBand(risk.residualScore)]}>{risk.residualScore}</Badge></Field>
                </div>
              </div>
            )}
            {tab === "treatment" && (
              <div className="space-y-4">
                <Field label={`Treatment — ${risk.treatment}`}>{risk.treatmentPlan}</Field>
                {risk.transferProvider && <Field label="Transfer provider">{risk.transferProvider}</Field>}
                {risk.acceptanceRationale && <Field label="Acceptance rationale">{risk.acceptanceRationale}</Field>}
                {risk.avoidancePlan && <Field label="Avoidance plan">{risk.avoidancePlan}</Field>}
                <div>
                  <p className="overline mb-2 text-tertiary">Mitigating actions</p>
                  <div className="space-y-2">
                    {risk.mitigatingActions.length === 0 && <p className="text-[13px] text-tertiary">No mitigating actions yet.</p>}
                    {risk.mitigatingActions.map((a) => (
                      <div key={a.id} className="flex items-center gap-2.5 rounded-control border border-subtle p-2.5">
                        <Checkbox aria-label={`Toggle ${a.title}`} checked={a.done} onChange={() => toggleAction(risk.id, a.id)} />
                        <span className={`min-w-0 flex-1 truncate text-[13px] ${a.done ? "text-tertiary line-through" : "text-primary"}`}>{a.title}</span>
                        <Avatar name={peopleMap.get(a.assigneeId)?.name ?? "?"} size="xs" decorative />
                        <span className="tnum whitespace-nowrap text-[12px] text-tertiary">{formatDate(a.dueDate)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {tab === "controls" && (
              <div className="space-y-2">
                {linked.length === 0 && <p className="text-[13px] text-tertiary">No controls linked to this risk.</p>}
                {linked.map((c) => (
                  <Link key={c.id} to={`/app/controls?drawer=control:${c.id}`} className="flex items-center gap-3 rounded-control border border-subtle p-2.5 hover:bg-surface-2">
                    <span className="font-mono text-[12px] text-tertiary">{c.code}</span>
                    <span className="min-w-0 flex-1 truncate text-[13px] text-primary">{c.name}</span>
                  </Link>
                ))}
              </div>
            )}
            {tab === "activity" && <ActivityTimeline events={risk.activity} peopleMap={peopleMap} />}
            {tab === "comments" && <CommentsThread comments={risk.comments} people={people} peopleMap={peopleMap} onSubmit={(b, m) => addComment(risk.id, b, m)} />}
          </div>
        </div>
      )}
    </Drawer>
  );
}
