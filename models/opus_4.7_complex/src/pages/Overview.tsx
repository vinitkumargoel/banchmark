// file: src/pages/Overview.tsx
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUp, RefreshCw } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardBody, Select, DataTable, Avatar, type Column } from "@/components/ui";
import { Sparkline } from "@/components/charts/Sparkline";
import { FrameworkHealthChart, type HealthRow } from "@/components/charts/FrameworkHealthChart";
import { RiskHeatmap } from "@/components/grc/RiskHeatmap";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { selectControlsByFramework, selectMyTasks } from "@/stores/selectors";
import { computeKpis, type Kpi } from "@/lib/metrics";
import { taskStateMeta } from "@/lib/status";
import { entityHref } from "@/lib/links";
import { formatDate, relativeTime, deltaLabel, formatDateTime } from "@/lib/format";
import { FRAMEWORK_LABEL } from "@/lib/frameworkMeta";
import type { Task } from "@/types/tasks";

const PERIODS = [{ value: "7", label: "Last 7 days" }, { value: "30", label: "Last 30 days" }, { value: "quarter", label: "Last quarter" }, { value: "ytd", label: "YTD" }, { value: "custom", label: "Custom" }];

function KpiCard({ kpi }: { kpi: Kpi }) {
  const favorable = kpi.lowerIsBetter ? kpi.delta <= 0 : kpi.delta >= 0;
  return (
    <Link to={kpi.href}>
      <Card padded className="h-full transition-colors hover:border-strong">
        <p className="text-[12px] text-secondary">{kpi.label}</p>
        <div className="mt-1 flex items-end justify-between gap-2">
          <span className="tnum text-2xl font-semibold text-primary">{kpi.value}</span>
          <span className={`tnum inline-flex items-center gap-0.5 text-[12px] ${favorable ? "text-success" : "text-danger"}`}>
            {kpi.delta >= 0 ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}{deltaLabel(kpi.delta)}
          </span>
        </div>
        <div className="mt-2"><Sparkline data={kpi.spark} tone={favorable ? "success" : "danger"} /></div>
      </Card>
    </Link>
  );
}

export default function Overview() {
  const store = useEntitiesStore();
  const peopleMap = usePeopleMap();
  const [period, setPeriod] = useState("30");
  const [updated, setUpdated] = useState(() => new Date().toISOString());

  const kpis = useMemo(() => computeKpis(store), [store]);
  const health: HealthRow[] = store.frameworks.map((f) => {
    const fc = selectControlsByFramework(store.controls, f.key);
    const c = { implemented: 0, in_progress: 0, needs_review: 0, failing: 0, not_started: 0 };
    for (const x of fc) c[x.status]++;
    return { name: FRAMEWORK_LABEL[f.key].short, ...c };
  });
  const myTasks = selectMyTasks(store.tasks, store.currentUserId).slice(0, 8);
  const recent = store.activity.slice(0, 20);
  const milestones = useMemo(
    () => store.audits.flatMap((a) => a.milestones.filter((m) => !m.done).map((m) => ({ ...m, audit: a.name }))).sort((x, y) => new Date(x.date).getTime() - new Date(y.date).getTime()).slice(0, 5),
    [store.audits],
  );

  const taskCols: Column<Task>[] = [
    { key: "title", header: "Task", cell: (t) => <span className="text-[13px] font-medium text-primary">{t.title}</span> },
    { key: "entity", header: "Linked", hideable: true, cell: (t) => <Link to={entityHref(t.entityType, t.entityId)} className="font-mono text-[11px] text-info hover:underline">{t.entityLabel}</Link> },
    { key: "state", header: "State", cell: (t) => <StatusBadge meta={taskStateMeta(t.state)} /> },
    { key: "due", header: "Due", align: "right", cell: (t) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(t.dueDate)}</span> },
  ];

  return (
    <div>
      <PageHeader title="Overview" description={`Program health · ${PERIODS.find((p) => p.value === period)?.label.toLowerCase()}`}
        actions={
          <>
            <Select aria-label="Period" className="w-40" value={period} onChange={(e) => setPeriod(e.target.value)} options={PERIODS} />
            <button type="button" onClick={() => setUpdated(new Date().toISOString())} className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-control border border-default bg-surface px-2.5 text-[12px] text-secondary hover:bg-surface-2">
              <RefreshCw className="size-3.5" /> Updated {relativeTime(updated)}
            </button>
          </>
        } />

      <div className="space-y-5 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
          {kpis.map((k) => <KpiCard key={k.key} kpi={k} />)}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Control health by framework</CardTitle></CardHeader>
            <CardBody><FrameworkHealthChart data={health} /></CardBody>
          </Card>
          <Card>
            <CardHeader><CardTitle>Risk heat map</CardTitle></CardHeader>
            <CardBody className="grid place-items-center"><RiskHeatmap risks={store.risks} compact /></CardBody>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>My tasks</CardTitle><Link to="/app/tasks" className="text-[12px] text-info hover:underline">View all</Link></CardHeader>
            <CardBody><DataTable ariaLabel="My tasks" rows={myTasks} columns={taskCols} rowId={(t) => t.id} /></CardBody>
          </Card>
          <Card>
            <CardHeader><CardTitle>Upcoming audit milestones</CardTitle></CardHeader>
            <CardBody className="space-y-2.5">
              {milestones.map((m) => (
                <div key={m.id} className="flex items-center justify-between gap-3 text-[13px]">
                  <div className="min-w-0"><p className="truncate text-primary">{m.name}</p><p className="truncate text-[11px] text-tertiary">{m.audit}</p></div>
                  <div className="flex items-center gap-2 text-tertiary"><span className="tnum whitespace-nowrap text-[12px]">{formatDate(m.date)}</span><Avatar name={peopleMap.get(m.ownerId)?.name ?? "?"} size="xs" decorative /></div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>

        <Card>
          <CardHeader><CardTitle>Recent activity</CardTitle><span className="text-[11px] text-tertiary">as of {formatDateTime(updated)}</span></CardHeader>
          <CardBody className="space-y-0.5">
            {recent.map((e) => (
              <Link key={e.id} to={entityHref(e.entityType, e.entityId)} className="flex items-center gap-2.5 rounded-control px-1.5 py-1.5 hover:bg-surface-2">
                <Avatar name={peopleMap.get(e.actorId)?.name ?? "System"} size="xs" decorative />
                <span className="min-w-0 flex-1 truncate text-[13px] text-secondary"><span className="font-medium text-primary">{peopleMap.get(e.actorId)?.name ?? "System"}</span> {e.summary}</span>
                <span className="tnum whitespace-nowrap text-[11px] text-tertiary">{relativeTime(e.at)}</span>
              </Link>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
