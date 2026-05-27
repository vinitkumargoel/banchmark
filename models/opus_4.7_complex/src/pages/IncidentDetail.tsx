// file: src/pages/IncidentDetail.tsx
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { differenceInHours, parseISO } from "date-fns";
import { PageHeader } from "@/components/layout/PageHeader";
import { Tabs, Badge, Avatar } from "@/components/ui";
import { StateStepper, type StepperStep } from "@/components/grc/StateStepper";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { ActivityTimeline } from "@/components/grc/ActivityTimeline";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useTrackRecent } from "@/hooks/useTrackRecent";
import { incidentSeverityMeta, incidentStateMeta } from "@/lib/governance";
import { INCIDENT_STATE_ORDER } from "@/types/enums";
import { formatDateTime, relativeTime } from "@/lib/format";
import NotFound from "./NotFound";

const TABS = [{ value: "overview", label: "Overview" }, { value: "timeline", label: "Timeline" }, { value: "affected", label: "Affected" }, { value: "postmortem", label: "Post-mortem" }, { value: "activity", label: "Activity" }];
const dur = (from: string, to: string | null): string => to ? `${differenceInHours(parseISO(to), parseISO(from))}h` : "—";

export default function IncidentDetail() {
  const { id } = useParams<{ id: string }>();
  const incident = useEntitiesStore((s) => s.incidents.find((i) => i.id === id));
  const controls = useEntitiesStore((s) => s.controls);
  const peopleMap = usePeopleMap();
  const [tab, setTab] = useState("overview");
  const codeOf = useMemo(() => new Map(controls.map((c) => [c.id, c.code])), [controls]);
  useTrackRecent(incident ? { type: "incident", id: incident.id, label: incident.code, title: incident.title } : null);

  if (!incident) return <NotFound />;
  const current = INCIDENT_STATE_ORDER.indexOf(incident.state);
  const steps: StepperStep[] = INCIDENT_STATE_ORDER.map((s, i) => ({ label: s.charAt(0).toUpperCase() + s.slice(1), at: i <= current ? incident.stateHistory.find((h) => h.state === s)?.at ?? null : null }));

  return (
    <div>
      <PageHeader title={incident.title} description={incident.code}
        actions={<StatusBadge meta={incidentSeverityMeta(incident.severity)} />}>
        <div className="pb-3"><Tabs items={TABS} value={tab} onChange={setTab} /></div>
      </PageHeader>
      <div className="space-y-5 p-4 sm:p-6">
        <div className="rounded-card border border-subtle bg-surface p-5"><StateStepper steps={steps} current={current} /></div>

        {tab === "overview" && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-card border border-subtle bg-surface p-4 text-[13px]">
              <p className="text-secondary">{incident.description}</p>
              <div className="grid grid-cols-2 gap-3 border-t border-subtle pt-3">
                <div><p className="overline text-tertiary">Detected</p><p className="tnum mt-0.5 text-secondary">{formatDateTime(incident.detectedAt)}</p></div>
                <div><p className="overline text-tertiary">State</p><p className="mt-0.5"><StatusBadge meta={incidentStateMeta(incident.state)} /></p></div>
                <div><p className="overline text-tertiary">Time to mitigate</p><p className="tnum mt-0.5 text-secondary">{dur(incident.detectedAt, incident.mitigatedAt)}</p></div>
                <div><p className="overline text-tertiary">Time to resolve</p><p className="tnum mt-0.5 text-secondary">{dur(incident.detectedAt, incident.resolvedAt)}</p></div>
              </div>
            </div>
            <div className="rounded-card border border-subtle bg-surface p-4">
              <p className="overline mb-2 text-tertiary">Owner</p>
              <span className="inline-flex items-center gap-1.5 text-[13px] text-secondary"><Avatar name={peopleMap.get(incident.ownerId)?.name ?? "?"} size="sm" decorative /> {peopleMap.get(incident.ownerId)?.name}</span>
            </div>
          </div>
        )}
        {tab === "timeline" && (
          <ol className="max-w-2xl space-y-3 border-l border-subtle pl-4">
            {incident.timeline.map((t) => (
              <li key={t.id} className="relative">
                <span className="absolute -left-[22px] top-1 size-2 rounded-full bg-accent" aria-hidden />
                <p className="text-[13px] text-primary">{t.text}</p>
                <p className="text-[11px] text-tertiary">{peopleMap.get(t.authorId)?.name} · {relativeTime(t.at)}</p>
              </li>
            ))}
          </ol>
        )}
        {tab === "affected" && (
          <div className="max-w-2xl space-y-4">
            <div><p className="overline mb-1.5 text-tertiary">Affected systems</p><div className="flex flex-wrap gap-1.5">{incident.affectedSystems.map((s) => <Badge key={s}>{s}</Badge>)}</div></div>
            <div><p className="overline mb-1.5 text-tertiary">Affected controls</p>
              {incident.affectedControlIds.length === 0 ? <p className="text-[13px] text-tertiary">None linked.</p> : incident.affectedControlIds.map((cid) => (
                <Link key={cid} to={`/app/controls?drawer=control:${cid}`} className="mr-1.5 inline-flex rounded-chip border border-subtle bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-secondary hover:bg-surface">{codeOf.get(cid)}</Link>
              ))}
            </div>
          </div>
        )}
        {tab === "postmortem" && (
          <div className="max-w-2xl rounded-card border border-subtle bg-surface p-4 text-[13px] text-secondary">{incident.postmortem ?? "No post-mortem has been published for this incident yet."}</div>
        )}
        {tab === "activity" && <div className="max-w-2xl rounded-card border border-subtle bg-surface p-4"><ActivityTimeline events={incident.activity} peopleMap={peopleMap} /></div>}
      </div>
    </div>
  );
}
