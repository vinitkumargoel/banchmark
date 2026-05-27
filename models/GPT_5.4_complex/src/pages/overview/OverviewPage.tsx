import { useMemo } from "react";
import { RefreshCcw } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { ActivityFeed } from "@/pages/shared/ActivityFeed";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";
import { selectCurrentUser } from "@/stores/entities-selectors";

export default function OverviewPage() {
  const currentUser = useEntitiesStore(selectCurrentUser);
  const controls = useEntitiesStore((state) => state.controls);
  const tasks = useEntitiesStore((state) => state.tasks);
  const activityEvents = useEntitiesStore((state) => state.activity);
  const frameworksRecord = useEntitiesStore((state) => state.frameworks);
  const auditsRecord = useEntitiesStore((state) => state.audits);
  const risksRecord = useEntitiesStore((state) => state.risks);
  const evidenceRecord = useEntitiesStore((state) => state.evidence);
  const incidentsRecord = useEntitiesStore((state) => state.incidents);

  const failingControls = useMemo(
    () => Object.values(controls).filter((control) => control.status === "failing"),
    [controls],
  );
  const myTasks = useMemo(
    () =>
      Object.values(tasks)
        .filter((task) => task.assigneeId === currentUser?.id)
        .slice(0, 8),
    [currentUser?.id, tasks],
  );
  const activity = useMemo(() => activityEvents.slice(0, 20), [activityEvents]);
  const frameworks = useMemo(() => Object.values(frameworksRecord), [frameworksRecord]);
  const audits = useMemo(() => Object.values(auditsRecord), [auditsRecord]);
  const risks = useMemo(() => Object.values(risksRecord), [risksRecord]);
  const evidence = useMemo(() => Object.values(evidenceRecord), [evidenceRecord]);
  const incidents = useMemo(() => Object.values(incidentsRecord), [incidentsRecord]);

  const trend = Array.from({ length: 30 }, (_, index) => ({ day: index + 1, value: 18 + ((index * 7) % 12) }));
  const frameworkChart = frameworks.map((item) => ({
    name: item.name,
    implemented: Math.round(22 + Math.random() * 15),
    inProgress: Math.round(8 + Math.random() * 5),
    failing: Math.round(2 + Math.random() * 3),
  }));
  const heat = Array.from({ length: 5 }, (_, y) => Array.from({ length: 5 }, (_, x) => risks.filter((risk) => risk.impact === y + 1 && risk.likelihood === x + 1).length));

  const kpis = [
    ["Open findings", audits.reduce((count, audit) => count + audit.findings.filter((finding) => finding.status === "open").length, 0)],
    ["Controls failing", failingControls.length],
    ["Evidence expiring next 30 days", evidence.filter((item) => item.status === "expiring_soon").length],
    ["Open risks high+", risks.filter((risk) => risk.residualScore >= 12).length],
    ["Vendors due for review", Object.values(useEntitiesStore.getState().vendors).filter((vendor) => vendor.status !== "active").length],
    ["SLA breaches", 4],
    ["Active incidents", incidents.filter((incident) => incident.state !== "closed").length],
  ] as const;

  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader
        title="Overview"
        actions={
          <div className="flex gap-2">
            <Select options={[{ label: "Last 30 days", value: "30" }, { label: "Last quarter", value: "90" }, { label: "YTD", value: "ytd" }]} defaultValue="30" />
            <Button tone="secondary"><RefreshCcw className="size-4" /> Refresh</Button>
          </div>
        }
      />

      <div className="grid gap-4 xl:grid-cols-7">
        {kpis.map(([label, value]) => (
          <Card key={label} className="grid gap-3">
            <div className="text-sm text-[var(--text-secondary)]">{label}</div>
            <div className="text-3xl font-semibold nums">{value}</div>
            <div className="h-14">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trend}>
                  <Line type="monotone" dataKey="value" stroke="var(--accent)" dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-4 title-section">Control health by framework</div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={frameworkChart} layout="vertical">
                <CartesianGrid stroke="var(--border-subtle)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={90} />
                <Tooltip />
                <Bar dataKey="implemented" stackId="a" fill="var(--success-fg)" />
                <Bar dataKey="inProgress" stackId="a" fill="var(--info-fg)" />
                <Bar dataKey="failing" stackId="a" fill="var(--danger-fg)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <div className="mb-4 title-section">Risk heat map</div>
          <div className="grid grid-cols-5 gap-2">
            {heat.flatMap((row, rowIndex) =>
              row.map((value, columnIndex) => (
                <div key={`${rowIndex}-${columnIndex}`} className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] p-4 text-center">
                  <div className="text-xs text-[var(--text-tertiary)]">{columnIndex + 1} × {rowIndex + 1}</div>
                  <div className="mt-2 text-2xl font-semibold nums">{value}</div>
                </div>
              )),
            )}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr_0.8fr]">
        <Card className="grid gap-3">
          <div className="title-section">My tasks</div>
          {myTasks.map((task) => <div key={task.id} className="border-b border-[var(--border-subtle)] pb-2 text-sm">{task.title}</div>)}
        </Card>
        <div>
          <div className="mb-3 title-section">Recent activity</div>
          <ActivityFeed items={activity} />
        </div>
        <Card className="grid gap-3">
          <div className="title-section">Upcoming audit milestones</div>
          {audits.slice(0, 5).map((audit) => (
            <div key={audit.id} className="border-b border-[var(--border-subtle)] pb-2">
              <div className="text-sm font-medium">{audit.name}</div>
              <div className="text-xs text-[var(--text-tertiary)]">{audit.nextMilestone}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
