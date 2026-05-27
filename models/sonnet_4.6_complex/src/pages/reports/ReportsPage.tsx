import { useState, useMemo } from "react";
import { Download, Printer } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";
import { Button } from "../../components/ui/Button";
import { Progress } from "../../components/ui/Progress";
import { Badge } from "../../components/ui/Badge";
import { FRAMEWORK_NAMES } from "../../types";
import type { FrameworkKey, ControlStatus } from "../../types";

const STATUS_ORDER: ControlStatus[] = ["implemented", "in_progress", "needs_review", "failing", "not_started"];
const STATUS_COLORS: Record<ControlStatus, string> = {
  implemented: "bg-[var(--success-fg)]",
  in_progress: "bg-[var(--accent)]",
  needs_review: "bg-[var(--warning-fg)]",
  failing: "bg-[var(--danger-fg)]",
  not_started: "bg-[var(--border-strong)]",
};
const STATUS_LABELS: Record<ControlStatus, string> = {
  implemented: "Implemented",
  in_progress: "In Progress",
  needs_review: "Needs Review",
  failing: "Failing",
  not_started: "Not Started",
};

const REPORTS = [
  { id: "controls", label: "Controls Summary" },
  { id: "risks", label: "Risk Register" },
  { id: "evidence", label: "Evidence Health" },
  { id: "vendors", label: "Vendor Risk" },
  { id: "compliance", label: "Compliance Coverage" },
  { id: "incidents", label: "Incident Summary" },
];

const FRAMEWORK_KEYS: FrameworkKey[] = ["soc2", "iso27001", "hipaa", "gdpr", "pci_dss"];

export default function ReportsPage() {
  const [activeReport, setActiveReport] = useState("controls");
  const { controls, risks, evidence, vendors, incidents } = useEntitiesStore();

  const controlsByStatus = useMemo(() => {
    const map: Partial<Record<ControlStatus, number>> = {};
    for (const c of controls) map[c.status] = (map[c.status] ?? 0) + 1;
    return map;
  }, [controls]);

  const controlsByFramework = useMemo(() => {
    const map: Partial<Record<FrameworkKey, { total: number; implemented: number }>> = {};
    for (const c of controls) {
      for (const fk of c.frameworks) {
        if (!map[fk]) map[fk] = { total: 0, implemented: 0 };
        const entry = map[fk]!;
        entry.total += 1;
        if (c.status === "implemented") entry.implemented += 1;
      }
    }
    return map;
  }, [controls]);

  const evidenceByStatus = useMemo(() => {
    const map = { current: 0, expiring_soon: 0, expired: 0, missing: 0 };
    for (const e of evidence) map[e.status] = (map[e.status] ?? 0) + 1;
    return map;
  }, [evidence]);

  const riskBySeverity = useMemo(() => {
    const map = { critical: 0, high: 0, medium: 0, low: 0 };
    for (const r of risks) map[r.severity] = (map[r.severity] ?? 0) + 1;
    return map;
  }, [risks]);

  const openIncidents = incidents.filter((i) => i.state === "open" || i.state === "investigating");
  const vendorsByTier = useMemo(() => {
    const map = { critical: 0, high: 0, medium: 0, low: 0 };
    for (const v of vendors) map[v.tier] = (map[v.tier] ?? 0) + 1;
    return map;
  }, [vendors]);

  return (
    <div className="flex h-full">
      {/* Report list sidebar */}
      <div className="w-52 shrink-0 border-r border-[var(--border-subtle)] flex flex-col">
        <div className="px-4 py-4 border-b border-[var(--border-subtle)]">
          <h2 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">Reports</h2>
        </div>
        <nav className="flex-1 py-2">
          {REPORTS.map((r) => (
            <button
              key={r.id}
              onClick={() => setActiveReport(r.id)}
              className={clsx(
                "w-full text-left px-4 py-2 text-sm transition-colors",
                activeReport === r.id
                  ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)] font-medium"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
              )}
            >
              {r.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Report content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-[var(--text-primary)]">{REPORTS.find((r) => r.id === activeReport)?.label}</h1>
            <p className="text-xs text-[var(--text-tertiary)]">Generated {format(new Date(), "MMMM d, yyyy")}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => window.print()}>
              <Printer size={13} />
              Print
            </Button>
            <Button variant="secondary" size="sm">
              <Download size={13} />
              Export CSV
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 print:p-0">
          {activeReport === "controls" && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {STATUS_ORDER.map((status) => (
                  <div key={status} className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-3">
                    <p className="text-xl font-bold text-[var(--text-primary)]">{controlsByStatus[status] ?? 0}</p>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{STATUS_LABELS[status]}</p>
                    <div className={clsx("w-full h-1 rounded mt-2", STATUS_COLORS[status])} />
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Status Distribution</h3>
                <div className="flex h-8 rounded-[4px] overflow-hidden">
                  {STATUS_ORDER.map((status) => {
                    const count = controlsByStatus[status] ?? 0;
                    const pct = Math.round((count / controls.length) * 100);
                    if (pct === 0) return null;
                    return (
                      <div key={status} className={clsx("h-full flex items-center justify-center text-[10px] font-medium text-white", STATUS_COLORS[status])} style={{ width: `${pct}%` }} title={`${STATUS_LABELS[status]}: ${pct}%`}>
                        {pct >= 10 ? `${pct}%` : ""}
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-3 mt-2">
                  {STATUS_ORDER.map((status) => (
                    <span key={status} className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                      <span className={clsx("w-2 h-2 rounded-full", STATUS_COLORS[status])} />{STATUS_LABELS[status]}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">By Owner (Top 8)</h3>
                <div className="space-y-2">
                  {PEOPLE.slice(0, 8).map((person) => {
                    const owned = controls.filter((c) => c.ownerId === person.id);
                    const implemented = owned.filter((c) => c.status === "implemented").length;
                    return owned.length > 0 ? (
                      <div key={person.id} className="flex items-center gap-3">
                        <span className="text-xs text-[var(--text-secondary)] w-36 truncate shrink-0">{person.name}</span>
                        <div className="flex-1"><Progress value={owned.length > 0 ? Math.round((implemented / owned.length) * 100) : 0} size="sm" /></div>
                        <span className="text-xs text-[var(--text-tertiary)] w-20 text-right shrink-0">{implemented}/{owned.length} implemented</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </>
          )}

          {activeReport === "compliance" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Framework Coverage</h3>
              {FRAMEWORK_KEYS.map((fk) => {
                const data = controlsByFramework[fk];
                if (!data) return null;
                const pct = data.total > 0 ? Math.round((data.implemented / data.total) * 100) : 0;
                return (
                  <div key={fk} className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{FRAMEWORK_NAMES[fk]}</span>
                      <span className={clsx("text-sm font-bold", pct >= 80 ? "text-[var(--success-fg)]" : pct >= 60 ? "text-[var(--warning-fg)]" : "text-[var(--danger-fg)]")}>{pct}%</span>
                    </div>
                    <Progress value={pct} size="md" />
                    <p className="text-xs text-[var(--text-tertiary)] mt-1">{data.implemented} of {data.total} controls implemented</p>
                  </div>
                );
              })}
            </div>
          )}

          {activeReport === "risks" && (
            <>
              <div className="grid grid-cols-4 gap-3">
                {(["critical", "high", "medium", "low"] as const).map((sev) => (
                  <div key={sev} className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-3">
                    <p className="text-xl font-bold text-[var(--text-primary)]">{riskBySeverity[sev]}</p>
                    <p className="text-xs text-[var(--text-secondary)] capitalize mt-0.5">{sev}</p>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Open Risks by Score (Top 10)</h3>
                <div className="space-y-2">
                  {risks.filter((r) => r.status !== "closed" && r.status !== "accepted").sort((a, b) => b.riskScore - a.riskScore).slice(0, 10).map((r) => (
                    <div key={r.id} className="flex items-center gap-3 p-2 rounded-[6px] border border-[var(--border-subtle)]">
                      <span className="font-mono text-xs text-[var(--text-tertiary)] w-16 shrink-0">{r.id}</span>
                      <span className="text-xs text-[var(--text-primary)] flex-1 truncate">{r.title}</span>
                      <Badge variant={r.severity === "critical" ? "danger" : r.severity === "high" ? "warning" : r.severity === "medium" ? "info" : "default"}>{r.severity}</Badge>
                      <span className="text-sm font-bold text-[var(--text-primary)] w-8 text-right">{r.riskScore}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeReport === "evidence" && (
            <>
              <div className="grid grid-cols-4 gap-3">
                {([["current", "success" as const], ["expiring_soon", "warning" as const], ["expired", "danger" as const], ["missing", "danger" as const]] as const).map(([status, variant]) => (
                  <div key={status} className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-3">
                    <p className="text-xl font-bold text-[var(--text-primary)]">{evidenceByStatus[status]}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Badge variant={variant}>{status.replace("_", " ")}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Expiring Soon (next 30 days)</h3>
                <div className="space-y-2">
                  {evidence.filter((e) => e.status === "expiring_soon").slice(0, 10).map((e) => (
                    <div key={e.id} className="flex items-center gap-3 p-2 rounded-[6px] border border-[var(--border-subtle)]">
                      <span className="font-mono text-xs text-[var(--text-tertiary)] w-16 shrink-0">{e.id}</span>
                      <span className="text-xs text-[var(--text-primary)] flex-1 truncate">{e.name}</span>
                      <span className="text-xs text-[var(--warning-fg)]">{e.expiresAt ? format(new Date(e.expiresAt), "MMM d, yyyy") : "—"}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeReport === "vendors" && (
            <>
              <div className="grid grid-cols-4 gap-3">
                {(["critical", "high", "medium", "low"] as const).map((tier) => (
                  <div key={tier} className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-3">
                    <p className="text-xl font-bold text-[var(--text-primary)]">{vendorsByTier[tier]}</p>
                    <p className="text-xs text-[var(--text-secondary)] capitalize mt-0.5">{tier} tier</p>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Questionnaire Completion</h3>
                <div className="space-y-2">
                  {vendors.sort((a, b) => a.questionnaireCompletionPct - b.questionnaireCompletionPct).map((v) => (
                    <div key={v.id} className="flex items-center gap-3">
                      <span className="text-xs text-[var(--text-secondary)] w-40 truncate shrink-0">{v.name}</span>
                      <div className="flex-1"><Progress value={v.questionnaireCompletionPct} size="sm" /></div>
                      <span className="text-xs text-[var(--text-tertiary)] w-10 text-right shrink-0">{v.questionnaireCompletionPct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeReport === "incidents" && (
            <>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: "Total", value: incidents.length },
                  { label: "Open", value: openIncidents.length },
                  { label: "SEV-1", value: incidents.filter((i) => i.severity === "sev1").length },
                  { label: "SEV-2", value: incidents.filter((i) => i.severity === "sev2").length },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-3">
                    <p className="text-xl font-bold text-[var(--text-primary)]">{value}</p>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
              {openIncidents.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Active Incidents</h3>
                  <div className="space-y-2">
                    {openIncidents.map((i) => (
                      <div key={i.id} className="flex items-center gap-3 p-2 rounded-[6px] border border-[var(--danger-fg)]/30 bg-[var(--danger-fg)]/5">
                        <span className="font-mono text-xs text-[var(--text-tertiary)] w-16 shrink-0">{i.id}</span>
                        <span className="text-xs font-medium text-[var(--text-primary)] flex-1 truncate">{i.title}</span>
                        <Badge variant={i.severity === "sev1" ? "danger" : "warning"}>{i.severity.toUpperCase()}</Badge>
                        <Badge variant={i.state === "open" ? "danger" : "warning"}>{i.state}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
