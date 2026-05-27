import { formatDistanceToNow } from "date-fns";
import { RefreshCw } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { HeatMap } from "../components/charts/HeatMap";
import { Sparkline } from "../components/charts/Sparkline";
import { StackedBars } from "../components/charts/StackedBars";
import { PersonName } from "../components/grc/PersonName";
import { TaskStateBadge } from "../components/grc/StatusPills";
import { Button, Card, DataTable, Select, type Column } from "../components/ui";
import { DevErrorButton } from "../components/layout/DevErrorButton";
import { useEntitiesStore } from "../stores/entities";
import type { Task } from "../types/domain";

export default function OverviewPage() {
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks)));
  const evidence = useEntitiesStore(useShallow((state) => Object.values(state.evidence)));
  const vendors = useEntitiesStore(useShallow((state) => Object.values(state.vendors)));
  const audits = useEntitiesStore(useShallow((state) => Object.values(state.audits)));
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks).filter((task) => task.assigneeId === "PER-001").slice(0, 8)));
  const activity = useEntitiesStore(useShallow((state) => state.activity.slice(0, 20)));
  const columns: Column<Task>[] = [
    { id: "title", header: "Task", render: (task) => task.title, sortValue: (task) => task.title },
    { id: "state", header: "State", render: (task) => <TaskStateBadge state={task.state} />, sortValue: (task) => task.state },
    { id: "due", header: "Due", render: (task) => new Date(task.dueDate).toLocaleDateString(), sortValue: (task) => task.dueDate },
  ];
  const bars = Object.entries(groupByFramework(controls)).map(([label, rows]) => ({ label, success: rows.filter((c) => c.status === "implemented").length, info: rows.filter((c) => c.status === "in_progress").length, danger: rows.filter((c) => c.status === "failing").length }));
  return (
    <div className="page">
      <DevErrorButton />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="page-title">Overview</h1><p className="text-sm text-[var(--text-secondary)]">Last updated {formatDistanceToNow(new Date(), { addSuffix: true })}</p></div>
        <div className="flex gap-2"><Select defaultValue="30"><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="quarter">Last quarter</option><option value="ytd">YTD</option><option value="custom">Custom</option></Select><Button icon={<RefreshCw size={14} />}>Refresh</Button></div>
      </div>
      <div className="grid gap-3 md:grid-cols-4 xl:grid-cols-7">{metrics(controls, evidence, risks, vendors, audits).map((metric, index) => <Card key={metric.label}><div className="text-xs text-[var(--text-secondary)]">{metric.label}</div><div className="mt-1 text-2xl font-semibold tabular">{metric.value}</div><div className="flex items-center justify-between"><span className="text-xs text-[var(--success-fg)]">{metric.delta}</span><Sparkline data={Array.from({ length: 30 }, (_, day) => (day * (index + 2)) % 17 + metric.value)} /></div></Card>)}</div>
      <div className="grid gap-3 lg:grid-cols-2"><Card><h2 className="section-title mb-3">Control health by framework</h2><StackedBars rows={bars} /></Card><Card><h2 className="section-title mb-3">Risk heat map</h2><HeatMap risks={risks} /></Card></div>
      <div className="grid gap-3 xl:grid-cols-3"><Card className="xl:col-span-2"><h2 className="section-title mb-3">My tasks</h2><DataTable rows={tasks} columns={columns} getId={(task) => task.id} sort="due:asc" onSort={() => undefined} /></Card><Card><h2 className="section-title mb-3">Upcoming audit milestones</h2>{audits.flatMap((audit) => audit.milestones.map((milestone) => ({ audit, milestone }))).slice(0, 5).map(({ audit, milestone }) => <div key={milestone.id} className="border-b border-[var(--border-subtle)] py-2 text-sm"><strong>{milestone.title}</strong><p className="text-[var(--text-secondary)]">{audit.name} · <PersonName id={milestone.ownerId} /></p></div>)}</Card></div>
      <Card><h2 className="section-title mb-3">Recent activity</h2><div className="grid gap-2">{activity.map((event) => <div key={event.id} className="flex items-center gap-3 text-sm"><PersonName id={event.actorId} /><span>{event.action}</span><code>{event.entityId}</code><span className="ml-auto text-[var(--text-tertiary)]">{formatDistanceToNow(new Date(event.createdAt), { addSuffix: true })}</span></div>)}</div></Card>
    </div>
  );
}

function metrics(controls: { status: string }[], evidence: { status: string }[], risks: { residualScore: number }[], vendors: { renewalDate: string }[], audits: { findings: unknown[] }[]) {
  return [
    { label: "Open findings", value: audits.reduce((sum, audit) => sum + audit.findings.length, 0), delta: "+2" },
    { label: "Controls failing", value: controls.filter((control) => control.status === "failing").length, delta: "-1" },
    { label: "Evidence expiring", value: evidence.filter((item) => item.status === "expiring_soon").length, delta: "+4" },
    { label: "Open risks high+", value: risks.filter((risk) => risk.residualScore >= 12).length, delta: "-3" },
    { label: "Vendors due", value: vendors.filter((vendor) => new Date(vendor.renewalDate).getTime() < Date.now() + 30 * 86400000).length, delta: "+1" },
    { label: "SLA breaches", value: 6, delta: "-2" },
    { label: "Active incidents", value: 4, delta: "0" },
  ];
}

function groupByFramework<T extends { frameworkMappings: { frameworkKey: string }[] }>(controls: T[]): Record<string, T[]> {
  return controls.reduce<Record<string, T[]>>((acc, control) => {
    const key = control.frameworkMappings[0]?.frameworkKey ?? "other";
    acc[key] = [...(acc[key] ?? []), control];
    return acc;
  }, {});
}
