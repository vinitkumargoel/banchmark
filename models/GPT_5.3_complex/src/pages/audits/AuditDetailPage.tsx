import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Badge, Card, Kanban, Tabs } from "../../components/ui";
import { useEntitiesStore } from "../../stores";
import { auditStateLabel } from "../../types";

const states = ["scoping", "fieldwork", "remediation", "issued", "closed"] as const;

export function AuditDetailPage() {
  const { id = "" } = useParams();
  const audit = useEntitiesStore((state) => state.audits[id]);
  const controls = useEntitiesStore((state) => state.controls);
  const moveRequest = useEntitiesStore((state) => state.moveAuditEvidenceRequest);
  const [tab, setTab] = useState("overview");
  const columns = useMemo(
    () =>
      ["requested", "provided", "accepted", "rejected"].map((status) => ({
        id: status,
        title: status[0]?.toUpperCase() + status.slice(1),
        items: audit?.evidenceRequests.filter((item) => item.status === status) ?? []
      })),
    [audit?.evidenceRequests]
  );
  if (!audit) return null;
  return (
    <div className="space-y-3">
      <header>
        <h1 className="text-2xl font-semibold">{audit.name}</h1>
        <div className="mt-2 flex flex-wrap gap-2">
          {states.map((state, index) => {
            const active = state === audit.state;
            const complete = states.indexOf(audit.state) > index;
            return (
              <span key={state} className={`rounded-[6px] px-2 py-1 text-xs ${active ? "bg-[var(--info-bg)] text-[var(--info-fg)]" : complete ? "bg-[var(--success-bg)] text-[var(--success-fg)]" : "bg-[var(--bg-surface-2)] text-[var(--text-secondary)]"}`}>
                {auditStateLabel(state)}
              </span>
            );
          })}
        </div>
      </header>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { key: "overview", label: "Overview" },
          { key: "findings", label: "Findings" },
          { key: "requests", label: "Evidence requests" },
          { key: "timeline", label: "Timeline" },
          { key: "files", label: "Files" }
        ]}
      />
      {tab === "overview" ? (
        <Card className="text-sm">
          Framework {audit.framework.toUpperCase()} · Scope {new Date(audit.scopeStartAt).toLocaleDateString()} – {new Date(audit.scopeEndAt).toLocaleDateString()}
        </Card>
      ) : null}
      {tab === "findings" ? (
        <Card className="space-y-2">
          {audit.findings.map((finding) => (
            <div key={finding.id} className="rounded-[6px] border border-[var(--border-subtle)] p-2 text-sm">
              <div className="flex items-center justify-between">
                <span>{finding.title}</span>
                <Badge>{finding.severity}</Badge>
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Control {controls[finding.controlId]?.id} · Due {new Date(finding.remediationDueAt).toLocaleDateString()} · {finding.status}
              </div>
            </div>
          ))}
        </Card>
      ) : null}
      {tab === "requests" ? (
        <Kanban
          columns={columns}
          onMove={(itemId, toColumnId) =>
            moveRequest(
              audit.id,
              itemId,
              toColumnId as "requested" | "provided" | "accepted" | "rejected",
              "PER-001"
            )
          }
          renderCard={(item) => (
            <div>
              <div>{item.title}</div>
              <div className="text-xs text-[var(--text-secondary)]">{controls[item.controlId]?.id}</div>
            </div>
          )}
        />
      ) : null}
      {tab === "timeline" ? (
        <Card className="space-y-2">
          {audit.activity.slice(0, 20).map((event) => (
            <div key={event.id} className="text-sm">
              {event.action} · {new Date(event.at).toLocaleString()}
            </div>
          ))}
        </Card>
      ) : null}
      {tab === "files" ? <Card className="text-sm text-[var(--text-secondary)]">Audit files and exports are listed here.</Card> : null}
    </div>
  );
}
