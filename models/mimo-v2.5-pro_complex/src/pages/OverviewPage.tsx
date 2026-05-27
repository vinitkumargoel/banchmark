import { useMemo } from "react";
import { AlertTriangle, Shield, FileText, AlertOctagon, Building2, Clock } from "lucide-react";
import { useControls, useRisks, useEvidence, useVendors, useIncidents, useAudits, useTasks, useCurrentPerson, useActivity, usePeople } from "../stores/entities-store";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { format } from "date-fns";

export default function OverviewPage() {
  const controlsRecord = useControls();
  const risksRecord = useRisks();
  const evidenceRecord = useEvidence();
  const vendorsRecord = useVendors();
  const incidentsRecord = useIncidents();
  const auditsRecord = useAudits();
  const tasksRecord = useTasks();
  const currentPerson = useCurrentPerson();
  const activityRecord = useActivity();
  const peopleRecord = usePeople();

  const controls = useMemo(() => Object.values(controlsRecord), [controlsRecord]);
  const risks = useMemo(() => Object.values(risksRecord), [risksRecord]);
  const evidence = useMemo(() => Object.values(evidenceRecord), [evidenceRecord]);
  const vendors = useMemo(() => Object.values(vendorsRecord), [vendorsRecord]);
  const incidents = useMemo(() => Object.values(incidentsRecord), [incidentsRecord]);
  const audits = useMemo(() => Object.values(auditsRecord), [auditsRecord]);
  const tasks = useMemo(() => Object.values(tasksRecord), [tasksRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);
  const recentActivity = useMemo(() => activityRecord.slice(0, 20), [activityRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const myTasks = useMemo(() => {
    if (!currentPerson) return [];
    return tasks.filter((t) => t.assigneeId === currentPerson.id && t.state !== "done").slice(0, 8);
  }, [tasks, currentPerson]);

  const kpis = useMemo(() => [
    {
      label: "Open Findings",
      value: audits.reduce((sum, a) => sum + a.findings.filter((f) => f.status !== "accepted").length, 0),
      icon: AlertTriangle,
      color: "var(--danger-fg)",
    },
    {
      label: "Controls Failing",
      value: controls.filter((c) => c.status === "failing").length,
      icon: Shield,
      color: "var(--danger-fg)",
    },
    {
      label: "Evidence Expiring",
      value: evidence.filter((e) => {
        const days = Math.ceil((new Date(e.nextDue).getTime() - Date.now()) / 86400000);
        return days > 0 && days <= 30;
      }).length,
      icon: FileText,
      color: "var(--warning-fg)",
    },
    {
      label: "Open Risks (High+)",
      value: risks.filter((r) => r.status !== "closed" && r.inherentScore >= 12).length,
      icon: AlertTriangle,
      color: "var(--warning-fg)",
    },
    {
      label: "Vendors Due for Review",
      value: vendors.filter((v) => {
        const days = Math.ceil((new Date(v.contractEnd).getTime() - Date.now()) / 86400000);
        return days <= 30 && days > 0;
      }).length,
      icon: Building2,
      color: "var(--info-fg)",
    },
    {
      label: "Active Incidents",
      value: incidents.filter((i) => i.state !== "closed" && i.state !== "resolved").length,
      icon: AlertOctagon,
      color: "var(--danger-fg)",
    },
    {
      label: "Active Audits",
      value: audits.filter((a) => a.state === "fieldwork" || a.state === "scoping").length,
      icon: Clock,
      color: "var(--info-fg)",
    },
  ], [audits, controls, evidence, risks, vendors, incidents]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Overview</h1>
        <p className="text-xs text-[var(--text-tertiary)]">Last updated: {format(new Date(), "MMM d, yyyy 'at' h:mm a")}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4" style={{ color: kpi.color }} />
                <p className="text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em]">{kpi.label}</p>
              </div>
              <p className="text-2xl font-semibold tabular-nums" style={{ color: kpi.color }}>{kpi.value}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">My Tasks</h3>
          {myTasks.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)] py-4 text-center">No open tasks assigned to you</p>
          ) : (
            <div className="space-y-2">
              {myTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-[var(--bg-surface-2)] transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--text-primary)] truncate">{task.title}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{task.entityId}</p>
                  </div>
                  <Badge variant={task.priority === "critical" ? "danger" : task.priority === "high" ? "warning" : "default"}>
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Recent Activity</h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {recentActivity.slice(0, 15).map((event) => (
              <div key={event.id} className="flex items-start gap-3">
                <Avatar name={personMap[event.actorId] ?? "System"} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[var(--text-primary)]">
                    <span className="font-medium">{personMap[event.actorId] ?? "System"}</span>{" "}
                    {event.action}{" "}
                    <span className="text-[var(--text-secondary)]">{event.entityName}</span>
                  </p>
                  <p className="text-xs text-[var(--text-tertiary)]">
                    {format(new Date(event.timestamp), "MMM d 'at' h:mm a")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
