import { useMemo } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Avatar, Badge, Button, Card, Drawer } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { dataset } from "@/data";
import { ControlStatusBadge } from "@/components/grc";
import { useEntitiesStore, selectControlById } from "@/stores/useEntitiesStore";

export function FrameworkDetailPage(): JSX.Element {
  const { key = "soc2" } = useParams();
  const framework = dataset.frameworks[key as keyof typeof dataset.frameworks] ?? Object.values(dataset.frameworks)[0];
  const [searchParams, setSearchParams] = useSearchParams();
  const controlId = searchParams.get("drawer")?.split(":")[1] ?? "";
  const control = useEntitiesStore(selectControlById(controlId));
  const controls = framework.sections.flatMap((section) => section.controlIds.map((id) => dataset.controls[id]).filter((item): item is NonNullable<typeof item> => Boolean(item)));
  const stats = useMemo(() => ({
    total: controls.length,
    implemented: controls.filter((item) => item.status === "implemented").length,
    in_progress: controls.filter((item) => item.status === "in_progress").length,
    needs_review: controls.filter((item) => item.status === "needs_review").length,
    failing: controls.filter((item) => item.status === "failing").length,
    not_started: controls.filter((item) => item.status === "not_started").length,
  }), [controls]);
  return <PageFrame title={framework.name} actions={<><select className="h-9 rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-sm"><option>{framework.version}</option></select><Button size="sm" tone="secondary">Export status report</Button></>}><div className="space-y-4"><div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">{Object.entries(stats).map(([label, value]) => <Card key={label} className="p-[var(--card-pad)]"><div className="text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">{label}</div><div className="mt-2 text-xl font-semibold">{value}</div></Card>)}</div>{framework.sections.map((section) => <details key={section.id} open className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"><summary className="cursor-pointer list-none text-sm font-semibold">{section.title}</summary><div className="mt-3 space-y-2">{section.controlIds.map((id) => { const item = dataset.controls[id]; if (!item) return null; return <button key={item.id} className="flex w-full items-center gap-3 rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2 text-left text-sm hover:bg-[var(--bg-surface-2)]" onClick={() => setSearchParams({ drawer: `control:${item.id}` })}><span className="font-mono text-xs">{item.id}</span><span className="min-w-0 flex-1 truncate">{item.name}</span><ControlStatusBadge status={item.status} /><Avatar name={dataset.people[item.ownerId]?.name ?? "Owner"} className="h-7 w-7" /><span className="text-xs text-[var(--text-secondary)]">{item.evidence.length} evidence</span></button>; })}</div></details>)}</div><Drawer open={Boolean(control)} onOpenChange={(open) => { if (!open) setSearchParams({}); }} title={control?.name ?? "Control detail"}>{control ? <div className="space-y-4 p-4 text-sm"><div className="flex items-center gap-2"><span className="font-mono text-xs">{control.id}</span><ControlStatusBadge status={control.status} /></div><div className="text-[var(--text-secondary)]">{control.description}</div><div><div className="text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Owner</div><div className="mt-2 flex items-center gap-2"><Avatar name={dataset.people[control.ownerId]?.name ?? "Owner"} /><span>{dataset.people[control.ownerId]?.name}</span></div></div></div> : null}</Drawer></PageFrame>;
}
