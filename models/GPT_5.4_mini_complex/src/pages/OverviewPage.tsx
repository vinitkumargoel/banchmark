import { useMemo, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { useShallow } from "zustand/react/shallow";
import { Button, Card, Badge, Avatar } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { dataset } from "@/data";
import { selectCurrentUser, selectMyTasks, useEntitiesStore, selectOverviewMetrics } from "@/stores/useEntitiesStore";
import { Sparkline, StackedBars, HeatMap } from "@/components/charts";

const periods = ["Last 7 days", "Last 30 days", "Last quarter", "YTD", "Custom"] as const;

export function OverviewPage(): JSX.Element {
  const [period, setPeriod] = useState<(typeof periods)[number]>("Last 30 days");
  const metrics = useEntitiesStore(useShallow(selectOverviewMetrics));
  const currentUser = useEntitiesStore(selectCurrentUser);
  const myTasks = useEntitiesStore(useShallow((state) => selectMyTasks(currentUser?.id ?? "")(state))).slice(0, 8);
  const activity = dataset.activity.slice(0, 20);
  const frameworks = Object.values(dataset.frameworks);
  const bars = frameworks.map((framework) => ({
    name: framework.name,
    implemented: Object.values(dataset.controls).filter((control) => control.frameworkRequirements[0]!.frameworkKey === framework.key && control.status === "implemented").length,
    inProgress: Object.values(dataset.controls).filter((control) => control.frameworkRequirements[0]!.frameworkKey === framework.key && control.status === "in_progress").length,
    failing: Object.values(dataset.controls).filter((control) => control.frameworkRequirements[0]!.frameworkKey === framework.key && control.status === "failing").length,
  }));
  const heatMap = useMemo(() => Array.from({ length: 5 }, (_, row) => Array.from({ length: 5 }, (_, col) => ((row + 1) * (col + 1)) % 10)), []);
  return <PageFrame title="Overview" actions={<><select className="h-9 rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-sm" value={period} onChange={(event) => setPeriod(event.target.value as typeof period)}>{periods.map((item) => <option key={item}>{item}</option>)}</select><Button tone="secondary" size="sm">Refresh</Button></>}>
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-7">{[
        ["Open findings", metrics.openFindings],
        ["Controls failing", metrics.controlsFailing],
        ["Evidence expiring", metrics.expiringEvidence],
        ["Open risks", metrics.highRisks],
        ["Vendors due", metrics.vendorsDue],
        ["SLA breaches", 2],
        ["Active incidents", metrics.incidents],
      ].map(([label, value]) => <Card key={label as string} className="p-[var(--card-pad)]"><div className="text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">{label}</div><div className="mt-2 text-2xl font-semibold">{value as number}</div><div className="mt-2 text-xs text-[var(--text-secondary)]">+3 vs previous</div><Sparkline data={Array.from({ length: 30 }, (_, index) => ({ value: Math.sin(index / 4) * 10 + index + (value as number) }))} /></Card>)}</div>
      <div className="grid gap-4 xl:grid-cols-2"><Card className="p-[var(--card-pad)]"><div className="mb-2 text-sm font-semibold">Control health by framework</div><StackedBars data={bars} /></Card><Card className="p-[var(--card-pad)]"><div className="mb-2 text-sm font-semibold">Risk heat map</div><HeatMap matrix={heatMap} labels={{ x: ["1", "2", "3", "4", "5"], y: ["1", "2", "3", "4", "5"] }} /></Card></div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="p-[var(--card-pad)]"><div className="mb-3 text-sm font-semibold">My tasks</div><div className="space-y-2">{myTasks.map((task) => <div key={task.id} className="flex items-center justify-between rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2 text-sm"><div><div className="font-medium">{task.title}</div><div className="text-xs text-[var(--text-secondary)]">{task.entityType.toUpperCase()} · {task.entityId}</div></div><Badge tone="neutral">{task.priority}</Badge></div>)}</div></Card>
        <Card className="p-[var(--card-pad)]"><div className="mb-3 text-sm font-semibold">Recent activity</div><div className="space-y-2">{activity.map((item) => <div key={item.id} className="flex items-start gap-3 rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2 text-sm"><Avatar name={dataset.people[item.actorId]?.name ?? "System"} className="h-7 w-7" /><div className="min-w-0"><div className="font-medium">{item.action}</div><div className="text-xs text-[var(--text-secondary)]">{item.entityType} · {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</div></div></div>)}</div></Card>
      </div>
      <Card className="p-[var(--card-pad)]"><div className="mb-3 text-sm font-semibold">Upcoming audit milestones</div><div className="space-y-2">{Object.values(dataset.audits).slice(0, 5).map((audit) => <div key={audit.id} className="flex items-center justify-between rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2 text-sm"><div><div className="font-medium">{audit.name}</div><div className="text-xs text-[var(--text-secondary)]">{audit.frameworkKey}</div></div><div className="text-right"><div>{new Date(audit.nextMilestoneAt).toLocaleDateString()}</div><div className="text-xs text-[var(--text-secondary)]">{dataset.people[audit.ownerId]?.name}</div></div></div>)}</div></Card>
    </div>
  </PageFrame>;
}
