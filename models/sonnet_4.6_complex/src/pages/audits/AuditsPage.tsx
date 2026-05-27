import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardList, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { Badge } from "../../components/ui/Badge";
import { EmptyState } from "../../components/ui/EmptyState";
import { FRAMEWORK_NAMES } from "../../types";
import type { AuditState } from "../../types";

const STATE_ORDER: AuditState[] = ["scoping", "fieldwork", "remediation", "issued", "closed"];

const STATE_LABELS: Record<AuditState, string> = {
  scoping: "Scoping",
  fieldwork: "Fieldwork",
  remediation: "Remediation",
  issued: "Issued",
  closed: "Closed",
};

const STATE_VARIANT: Record<AuditState, "default" | "info" | "warning" | "success" | "danger"> = {
  scoping: "default",
  fieldwork: "info",
  remediation: "warning",
  issued: "success",
  closed: "default",
};

const STEPPER_STEPS = STATE_ORDER.slice(0, 4);

function AuditStateProgress({ state }: { state: AuditState }) {
  const currentIdx = STATE_ORDER.indexOf(state);
  if (state === "closed") return <Badge variant="default">Closed</Badge>;
  return (
    <div className="flex items-center gap-1">
      {STEPPER_STEPS.map((s, i) => {
        const done = i < currentIdx;
        const active = i === currentIdx;
        return (
          <div key={s} className="flex items-center gap-1">
            <div className={clsx(
              "w-2 h-2 rounded-full",
              done ? "bg-[var(--success-fg)]" :
              active ? "bg-[var(--accent)]" :
              "bg-[var(--border-strong)]"
            )} />
            {i < STEPPER_STEPS.length - 1 && <div className={clsx("w-4 h-px", done ? "bg-[var(--success-fg)]" : "bg-[var(--border)]")} />}
          </div>
        );
      })}
      <span className="text-xs text-[var(--text-secondary)] ml-1">{STATE_LABELS[state]}</span>
    </div>
  );
}

export default function AuditsPage() {
  const { audits } = useEntitiesStore();
  const navigate = useNavigate();
  const [activeState, setActiveState] = useState<AuditState | "all">("all");

  const filtered = useMemo(() => {
    if (activeState === "all") return audits;
    return audits.filter((a) => a.state === activeState);
  }, [audits, activeState]);

  const countByState = useMemo(() => {
    const counts: Partial<Record<AuditState, number>> = {};
    for (const a of audits) counts[a.state] = (counts[a.state] ?? 0) + 1;
    return counts;
  }, [audits]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">Audits</h1>
        <p className="text-sm text-[var(--text-tertiary)]">{audits.length} audits</p>
      </div>

      {/* State filter tabs */}
      <div className="px-6 py-2 border-b border-[var(--border-subtle)] flex items-center gap-1 overflow-x-auto">
        {(["all", ...STATE_ORDER] as Array<AuditState | "all">).map((s) => (
          <button
            key={s}
            onClick={() => setActiveState(s)}
            className={clsx(
              "px-3 py-1.5 rounded-[6px] text-xs font-medium whitespace-nowrap transition-colors",
              activeState === s
                ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
            )}
          >
            {s === "all" ? "All" : STATE_LABELS[s]}
            {s !== "all" && countByState[s] !== undefined && (
              <span className="ml-1 text-[var(--text-tertiary)]">({countByState[s]})</span>
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {filtered.length === 0 ? (
          <EmptyState icon={ClipboardList} headline="No audits found" />
        ) : (
          <div className="space-y-3">
            {filtered.map((audit) => {
              const openFindings = audit.findings.filter((f) => f.status === "open").length;
              const totalRequests = audit.evidenceRequests.length;
              const acceptedRequests = audit.evidenceRequests.filter((r) => r.status === "accepted").length;
              return (
                <button
                  key={audit.id}
                  onClick={() => navigate(`/app/audits/${audit.id}`)}
                  className="w-full text-left rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-4 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-[var(--text-tertiary)]">{audit.id}</span>
                        <Badge variant={STATE_VARIANT[audit.state]}>{STATE_LABELS[audit.state]}</Badge>
                      </div>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] truncate">{audit.name}</h3>
                      <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{audit.auditor} · {FRAMEWORK_NAMES[audit.frameworkKey]}</p>
                    </div>
                    <ChevronRight size={14} className="text-[var(--text-tertiary)] shrink-0 mt-1" />
                  </div>

                  <div className="mt-3 flex items-center gap-6 flex-wrap">
                    <AuditStateProgress state={audit.state} />
                    <span className="text-xs text-[var(--text-tertiary)]">
                      {format(new Date(audit.startDate), "MMM d, yyyy")} – {format(new Date(audit.endDate), "MMM d, yyyy")}
                    </span>
                    {totalRequests > 0 && (
                      <span className="text-xs text-[var(--text-secondary)]">
                        Evidence: {acceptedRequests}/{totalRequests}
                      </span>
                    )}
                    {openFindings > 0 && (
                      <span className="text-xs text-[var(--warning-fg)] font-medium">{openFindings} open finding{openFindings !== 1 ? "s" : ""}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
