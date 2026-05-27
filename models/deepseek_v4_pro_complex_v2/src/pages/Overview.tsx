// file: src/pages/Overview.tsx
import { format } from "date-fns";
import { Clock } from "lucide-react";
import { useEntitiesStore } from "../stores/useEntitiesStore";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";

export default function Overview() {
  const controls = useEntitiesStore((s) => s.controls);
  const evidence = useEntitiesStore((s) => s.evidence);
  const risks = useEntitiesStore((s) => s.risks);
  const incidents = useEntitiesStore((s) => s.incidents);
  const tasks = useEntitiesStore((s) => s.tasks);
  const audits = useEntitiesStore((s) => s.audits);
  const vendors = useEntitiesStore((s) => s.vendors);
  const activity = useEntitiesStore((s) => s.activity);

  const failingControls = controls.filter((c) => c.status === "failing").length;
  const expiringEvidence = evidence.filter((e) => e.status === "expiring_soon" || e.status === "expired").length;
  const highRisks = risks.filter((r) => r.inherentScore >= 12).length;
  const openIncidents = incidents.filter((i) => i.state === "open" || i.state === "investigating").length;
  const vendorsDueReview = vendors.filter((v) => {
    const days = v.contracts[0] ? Math.ceil((new Date(v.contracts[0].endDate).getTime() - Date.now()) / 86400000) : 999;
    return days <= 30;
  }).length;
  const myTasks = tasks.filter((t) => t.assigneeId === "P-00001" && t.status !== "done").slice(0, 8);
  const recentActivity = activity.slice(0, 20);
  const kpis = [
    { label: "Controls Failing", value: failingControls, color: "border-t-[var(--danger-fg)]" },
    { label: "Evidence Expiring", value: expiringEvidence, color: "border-t-[var(--warning-fg)]" },
    { label: "Open High+ Risks", value: highRisks, color: "border-t-[var(--severity-critical)]" },
    { label: "Active Incidents", value: openIncidents, color: "border-t-[var(--danger-fg)]" },
    { label: "Vendors Due Review", value: vendorsDueReview, color: "border-t-[var(--warning-fg)]" },
    { label: "SLA Breaches", value: 0, color: "" },
    { label: "Audit Findings Open", value: audits.reduce((s, a) => s + a.findings.filter((f) => f.status === "open").length, 0), color: "border-t-[var(--info-fg)]" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[24px] font-semibold text-text-primary">Overview</h1>
        <span className="text-[11px] text-text-tertiary">Last updated: {format(new Date(), "MMM d, h:mm a")}</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2 mb-6">
        {kpis.map((kpi) => (
          <div key={kpi.label} className={`rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface px-3 py-2.5 border-t-2 ${kpi.color}`}>
            <div className="text-[10px] font-medium uppercase tracking-[0.06em] text-text-tertiary">{kpi.label}</div>
            <div className="text-[22px] font-semibold text-text-primary tabular-nums">{kpi.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* My Tasks */}
        <Card>
          <h3 className="text-[14px] font-semibold text-text-primary mb-3">My Tasks</h3>
          {myTasks.length === 0 ? (
            <p className="text-[13px] text-text-tertiary">No open tasks.</p>
          ) : (
            <div className="space-y-2">
              {myTasks.map((t) => (
                <div key={t.id} className="flex items-center gap-2 p-2 rounded border border-border-subtle">
                  <Badge variant={t.priority === "critical" ? "danger" : t.priority === "high" ? "warning" : "default"} className="text-[10px]">{t.priority}</Badge>
                  <span className="text-[13px] text-text-primary flex-1 truncate">{t.title}</span>
                  <span className="text-[11px] text-text-tertiary">{format(new Date(t.dueDate), "MMM d")}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Activity */}
        <Card>
          <h3 className="text-[14px] font-semibold text-text-primary mb-3">Recent Activity</h3>
          <div className="space-y-2">
            {recentActivity.slice(0, 8).map((a) => (
              <div key={a.id} className="flex items-start gap-2 text-[12px]">
                <Clock className="h-3 w-3 mt-0.5 text-text-tertiary flex-shrink-0" />
                <span className="text-text-primary">{a.description}</span>
                <span className="text-text-tertiary flex-shrink-0">{format(new Date(a.timestamp), "MMM d")}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
