import { ShieldCheck, AlertTriangle, FileCheck, Siren, TrendingUp, Calendar, CheckSquare } from "lucide-react";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { CURRENT_USER } from "../../data/people";
import { FRAMEWORKS } from "../../data/frameworks";
import { Card, CardHeader, CardBody } from "../../components/ui/Card";
import { ControlStatusBadge } from "../../components/grc/ControlStatusBadge";
import { FrameworkHealthBar } from "../../components/charts/FrameworkHealthBar";
import type { FrameworkKey, ControlStatus } from "../../types";

function KPICard({ label, value, sub, icon: Icon, href, colorClass = "" }: {
  label: string; value: string | number; sub?: string;
  icon: React.ElementType; href?: string; colorClass?: string;
}) {
  const content = (
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs text-[var(--text-tertiary)] font-medium">{label}</p>
        <p className={clsx("text-2xl font-bold text-[var(--text-primary)] mt-0.5", colorClass)}>{value}</p>
        {sub && <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{sub}</p>}
      </div>
      <div className="w-9 h-9 rounded-[6px] bg-[var(--bg-surface-2)] flex items-center justify-center shrink-0">
        <Icon size={18} className="text-[var(--text-secondary)]" />
      </div>
    </div>
  );

  return (
    <Card>
      {href ? <Link to={href} className="block hover:opacity-80 transition-opacity">{content}</Link> : content}
    </Card>
  );
}

export default function OverviewPage() {
  const { controls, risks, evidence, incidents, selectMyTasks } = useEntitiesStore();

  const myTasks = selectMyTasks(CURRENT_USER.id).filter((t) => t.state !== "done");
  const failingControls = controls.filter((c) => c.status === "failing");
  const expiringEvidence = evidence.filter((e) => e.status === "expiring_soon");
  const openIncidents = incidents.filter((i) => i.state === "open" || i.state === "investigating");
  const highRisks = risks.filter((r) => (r.severity === "critical" || r.severity === "high") && r.status !== "closed" && r.status !== "accepted");

  const frameworkStats = FRAMEWORKS.map((fw) => {
    const fwControls = controls.filter((c) => c.frameworks.includes(fw.key as FrameworkKey));
    const statusCounts = (["implemented","in_progress","needs_review","failing","not_started"] as ControlStatus[]).map((s) => ({
      status: s,
      count: fwControls.filter((c) => c.status === s).length,
    }));
    return { framework: fw, statusCounts, total: fwControls.length };
  });

  const recentActivity = [
    { id: "1", text: "INC-025: Anomalous data export detected", time: "1h ago", href: "/app/incidents/INC-025" },
    { id: "2", text: "SOC 2 audit evidence requested for CTL-04116", time: "3h ago", href: "/app/controls/CTL-04116" },
    { id: "3", text: "RSK-013 risk treatment plan updated", time: "5h ago", href: "/app/risks" },
    { id: "4", text: "Vendor Snowflake SOC 2 report due for renewal", time: "1d ago", href: "/app/vendors/VND-003" },
    { id: "5", text: "Q4 access review initiated by IT Operations", time: "2d ago", href: "/app/controls/CTL-04003" },
  ];

  const upcomingMilestones = [
    { id: "1", label: "Q4 Access Review Due", date: new Date(Date.now() + 7 * 86400000), href: "/app/controls/CTL-04003", priority: "critical" },
    { id: "2", label: "SOC 2 Evidence Submission", date: new Date(Date.now() + 14 * 86400000), href: "/app/audits/AUD-001", priority: "high" },
    { id: "3", label: "Okta Contract Renewal", date: new Date(2025, 7, 31), href: "/app/vendors/VND-004", priority: "medium" },
    { id: "4", label: "Annual DR Test", date: new Date(Date.now() + 45 * 86400000), href: "/app/controls/CTL-04010", priority: "medium" },
    { id: "5", label: "ISO 27001 Audit End Date", date: new Date(2025, 2, 31), href: "/app/audits/AUD-002", priority: "high" },
  ];

  return (
    <div className="p-6 max-w-[1400px] mx-auto space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Overview</h1>
        <p className="text-sm text-[var(--text-tertiary)] mt-0.5">
          Program health snapshot · {format(new Date(), "MMMM d, yyyy")}
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard
          label="Failing Controls"
          value={failingControls.length}
          sub={`${controls.length} total controls`}
          icon={ShieldCheck}
          href="/app/controls"
          colorClass={failingControls.length > 0 ? "text-[var(--danger-fg)]" : ""}
        />
        <KPICard
          label="Open High Risks"
          value={highRisks.length}
          sub={`${risks.length} total risks`}
          icon={AlertTriangle}
          href="/app/risks"
          colorClass={highRisks.length > 3 ? "text-[var(--warning-fg)]" : ""}
        />
        <KPICard
          label="Evidence Expiring"
          value={expiringEvidence.length}
          sub="within 30 days"
          icon={FileCheck}
          href="/app/evidence"
          colorClass={expiringEvidence.length > 10 ? "text-[var(--warning-fg)]" : ""}
        />
        <KPICard
          label="Active Incidents"
          value={openIncidents.length}
          sub={`${incidents.length} total incidents`}
          icon={Siren}
          href="/app/incidents"
          colorClass={openIncidents.length > 0 ? "text-[var(--danger-fg)]" : ""}
        />
      </div>

      {/* Main 2-col layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Framework health */}
        <div className="lg:col-span-2">
          <Card noPadding>
            <CardHeader>
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">Framework Health</h2>
              <Link to="/app/frameworks" className="text-xs text-[var(--link)] hover:underline">View all</Link>
            </CardHeader>
            <CardBody className="space-y-5">
              {frameworkStats.map(({ framework, statusCounts, total }) => (
                <FrameworkHealthBar
                  key={framework.key}
                  frameworkKey={framework.key as FrameworkKey}
                  statusCounts={statusCounts}
                  total={total}
                />
              ))}
            </CardBody>
          </Card>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Upcoming milestones */}
          <Card noPadding>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-[var(--text-tertiary)]" />
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">Upcoming</h2>
              </div>
            </CardHeader>
            <div>
              {upcomingMilestones.map((m) => (
                <Link
                  key={m.id}
                  to={m.href}
                  className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--bg-surface-2)] transition-colors"
                >
                  <p className="text-sm text-[var(--text-primary)] truncate">{m.label}</p>
                  <span className={clsx(
                    "text-xs font-medium shrink-0",
                    m.priority === "critical" ? "text-[var(--danger-fg)]" :
                    m.priority === "high" ? "text-[var(--warning-fg)]" :
                    "text-[var(--text-tertiary)]"
                  )}>
                    {format(m.date, "MMM d")}
                  </span>
                </Link>
              ))}
            </div>
          </Card>

          {/* Recent activity */}
          <Card noPadding>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className="text-[var(--text-tertiary)]" />
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">Recent Activity</h2>
              </div>
            </CardHeader>
            <div>
              {recentActivity.map((a) => (
                <Link
                  key={a.id}
                  to={a.href}
                  className="flex items-start justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--bg-surface-2)] transition-colors"
                >
                  <p className="text-sm text-[var(--text-secondary)] truncate">{a.text}</p>
                  <span className="text-xs text-[var(--text-tertiary)] shrink-0">{a.time}</span>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* My tasks */}
      {myTasks.length > 0 && (
        <Card noPadding>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CheckSquare size={14} className="text-[var(--text-tertiary)]" />
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">My Tasks</h2>
            </div>
            <Link to="/app/tasks" className="text-xs text-[var(--link)] hover:underline">View all</Link>
          </CardHeader>
          <div>
            {myTasks.slice(0, 6).map((task) => (
              <Link
                key={task.id}
                to="/app/tasks"
                className="flex items-center gap-4 px-4 py-3 border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--bg-surface-2)] transition-colors"
              >
                <span className={clsx(
                  "shrink-0 px-2 py-0.5 rounded-[4px] text-[10px] font-medium",
                  task.priority === "critical" ? "bg-[var(--danger-bg)] text-[var(--danger-fg)]" :
                  task.priority === "high" ? "bg-orange-50 text-orange-700" :
                  "bg-[var(--bg-surface-2)] text-[var(--text-tertiary)]"
                )}>
                  {task.priority}
                </span>
                <p className="flex-1 text-sm text-[var(--text-primary)] truncate">{task.title}</p>
                <span className="text-xs text-[var(--text-tertiary)] shrink-0">
                  {task.dueDate ? `Due ${format(new Date(task.dueDate), "MMM d")}` : "No due date"}
                </span>
              </Link>
            ))}
          </div>
        </Card>
      )}

      {/* Failing controls quick view */}
      {failingControls.length > 0 && (
        <Card noPadding>
          <CardHeader>
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Controls Requiring Attention</h2>
            <Link to="/app/controls?status=failing" className="text-xs text-[var(--link)] hover:underline">View all failing</Link>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]">
                  <th className="px-4 py-2 text-left text-xs font-medium text-[var(--text-tertiary)]">Control</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-[var(--text-tertiary)]">Status</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-[var(--text-tertiary)]">Evidence</th>
                </tr>
              </thead>
              <tbody>
                {failingControls.slice(0, 5).map((c) => (
                  <tr key={c.id} className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--bg-surface-2)] transition-colors">
                    <td className="px-4 py-3">
                      <Link to={`/app/controls/${c.id}`} className="font-mono text-xs text-[var(--text-tertiary)]">{c.id}</Link>
                      <p className="text-sm text-[var(--text-primary)]">{c.name}</p>
                    </td>
                    <td className="px-4 py-3"><ControlStatusBadge status={c.status} /></td>
                    <td className="px-4 py-3">
                      <span className={clsx("text-sm", c.evidenceCount === 0 ? "text-[var(--danger-fg)]" : "text-[var(--text-secondary)]")}>
                        {c.evidenceCount} items
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
