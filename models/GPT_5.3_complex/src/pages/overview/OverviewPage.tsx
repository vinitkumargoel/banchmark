import { formatDistanceToNow } from "date-fns";
import { useMemo, useState } from "react";
import { HeatMapGrid, SparklineChart, StackedFrameworkBars } from "../../components/charts";
import { Avatar, Card, Select } from "../../components/ui";
import { selectMyTasks, useEntitiesStore } from "../../stores";

const periods = ["Last 7 days", "Last 30 days", "Last quarter", "YTD", "Custom"];

function series(base: number): number[] {
  return Array.from({ length: 30 }, (_, index) => base + Math.round(Math.sin(index / 3) * 3) + (index % 5));
}

export function OverviewPage() {
  const [period, setPeriod] = useState(periods[1]);
  const [updatedAt, setUpdatedAt] = useState(new Date().toISOString());
  const controlsMap = useEntitiesStore((state) => state.controls);
  const risksMap = useEntitiesStore((state) => state.risks);
  const evidenceMap = useEntitiesStore((state) => state.evidence);
  const auditsMap = useEntitiesStore((state) => state.audits);
  const activityFeed = useEntitiesStore((state) => state.activity);
  const people = useEntitiesStore((state) => state.people);
  const controls = useMemo(() => Object.values(controlsMap), [controlsMap]);
  const risks = useMemo(() => Object.values(risksMap), [risksMap]);
  const evidence = useMemo(() => Object.values(evidenceMap), [evidenceMap]);
  const audits = useMemo(() => Object.values(auditsMap), [auditsMap]);
  const activity = useMemo(() => activityFeed.slice(0, 20), [activityFeed]);
  const currentUser = Object.values(people).find((person) => person.isCurrentUser);
  const myTasks = selectMyTasks(currentUser?.id ?? "");
  const frameworkBars = useMemo(() => {
    const keys = ["soc2", "iso27001", "hipaa", "gdpr", "pci_dss"];
    return keys.map((key) => {
      const rows = controls.filter((control) => control.frameworkRequirements.some((item) => item.framework === key));
      return {
        framework: key.toUpperCase(),
        implemented: rows.filter((item) => item.status === "implemented").length,
        inProgress: rows.filter((item) => item.status === "in_progress").length,
        failing: rows.filter((item) => item.status === "failing").length
      };
    });
  }, [controls]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold">Overview</h1>
        <Select value={period} onChange={(event) => setPeriod(event.target.value)} className="w-44">
          {periods.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
        <button type="button" className="rounded-[6px] border border-[var(--border)] px-3 py-2 text-sm" onClick={() => setUpdatedAt(new Date().toISOString())}>
          Refresh
        </button>
        <div className="ml-auto text-xs text-[var(--text-secondary)]">Last updated {formatDistanceToNow(new Date(updatedAt), { addSuffix: true })}</div>
      </div>
      <section className="grid gap-3 md:grid-cols-4 xl:grid-cols-7">
        {[
          ["Open findings", audits.flatMap((audit) => audit.findings).filter((finding) => finding.status !== "closed").length],
          ["Controls failing", controls.filter((item) => item.status === "failing").length],
          ["Evidence expiring next 30 days", evidence.filter((item) => item.status === "expiring_soon").length],
          ["Open risks high+", risks.filter((item) => item.residualScore >= 14 && item.status !== "closed").length],
          ["Vendors due for review", 4],
          ["SLA breaches", 3],
          ["Active incidents", useEntitiesStore.getState().incidents ? Object.values(useEntitiesStore.getState().incidents).filter((i) => i.state !== "closed").length : 0]
        ].map(([label, value], index) => (
          <Card key={label as string}>
            <div className="text-xs text-[var(--text-secondary)]">{label as string}</div>
            <div className="mt-1 text-2xl tabular">{value as number}</div>
            <div className="text-xs text-[var(--text-secondary)]">{index % 2 === 0 ? "+4.1%" : "-1.2%"} vs prior</div>
            <SparklineChart values={series(index * 2 + 8)} />
          </Card>
        ))}
      </section>
      <section className="grid gap-3 lg:grid-cols-2">
        <Card>
          <h2 className="mb-2 text-sm font-semibold">Control health by framework</h2>
          <StackedFrameworkBars rows={frameworkBars} />
        </Card>
        <Card>
          <h2 className="mb-2 text-sm font-semibold">Risk heat map</h2>
          <HeatMapGrid values={Array.from({ length: 5 }, (_, y) => Array.from({ length: 5 }, (_, x) => (x + y) % 4 + (x * y) % 3))} />
        </Card>
      </section>
      <section className="grid gap-3 lg:grid-cols-3">
        <Card>
          <h2 className="mb-2 text-sm font-semibold">My tasks</h2>
          <div className="space-y-2">
            {myTasks.slice(0, 8).map((task) => (
              <div key={task.id} className="rounded-[6px] border border-[var(--border-subtle)] p-2 text-sm">
                <div>{task.title}</div>
                <div className="text-xs text-[var(--text-secondary)]">{task.entityId}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="mb-2 text-sm font-semibold">Recent activity</h2>
          <div className="space-y-2">
            {activity.slice(0, 10).map((event) => {
              const actor = people[event.actorId];
              return (
                <div key={event.id} className="flex items-start gap-2">
                  <Avatar name={actor?.name ?? "User"} size="sm" />
                  <div className="text-sm">
                    <div>{event.action}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{formatDistanceToNow(new Date(event.at), { addSuffix: true })}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <h2 className="mb-2 text-sm font-semibold">Upcoming audit milestones</h2>
          <div className="space-y-2">
            {audits
              .flatMap((audit) => audit.milestones.map((milestone) => ({ ...milestone, audit: audit.name, ownerId: audit.ownerId })))
              .sort((a, b) => a.at.localeCompare(b.at))
              .slice(0, 5)
              .map((item) => (
                <div key={item.id} className="rounded-[6px] border border-[var(--border-subtle)] p-2 text-sm">
                  <div>{item.audit}</div>
                  <div className="text-xs text-[var(--text-secondary)]">{new Date(item.at).toLocaleDateString()}</div>
                </div>
              ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
