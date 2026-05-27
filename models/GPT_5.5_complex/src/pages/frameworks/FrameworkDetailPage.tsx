import { useParams, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { ControlDrawer } from "../../components/grc/ControlDrawer";
import { PersonName } from "../../components/grc/PersonName";
import { ControlStatusBadge } from "../../components/grc/StatusPills";
import { Button, Card, Select } from "../../components/ui";
import { DevErrorButton } from "../../components/layout/DevErrorButton";
import { useEntitiesStore } from "../../stores/entities";

export default function FrameworkDetailPage() {
  const { key } = useParams();
  const [params, setParams] = useSearchParams();
  const framework = useEntitiesStore(useShallow((state) => Object.values(state.frameworks).find((item) => item.key === key)));
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls).filter((control) => control.frameworkMappings.some((mapping) => mapping.frameworkKey === key))));
  const drawer = params.get("drawer")?.replace("control:", "") ?? null;
  if (!framework) return <Card>Unknown framework.</Card>;
  const counts = ["implemented", "in_progress", "needs_review", "failing", "not_started"].map((status) => ({ status, count: controls.filter((control) => control.status === status).length }));
  return (
    <div className="page">
      <DevErrorButton />
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="page-title">{framework.name}</h1><p className="text-sm text-[var(--text-secondary)]">{framework.version}</p></div><div className="flex gap-2"><Select defaultValue={framework.version}><option>{framework.version}</option></Select><Button>Export status report</Button></div></div>
      <div className="grid gap-3 md:grid-cols-6"><Card>Total <strong className="block text-xl">{controls.length}</strong></Card>{counts.map((item) => <Card key={item.status}>{item.status}<strong className="block text-xl">{item.count}</strong></Card>)}</div>
      {framework.sections.map((section) => <details key={section.id} open className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]"><summary className="cursor-pointer p-3 font-semibold">{section.name}</summary><div>{controls.filter((control) => control.frameworkMappings.some((mapping) => mapping.sectionId === section.id)).map((control) => <button key={control.id} type="button" onClick={() => { params.set("drawer", `control:${control.id}`); setParams(params, { replace: true }); }} className="grid w-full grid-cols-[120px_1fr_150px_160px_90px_120px] items-center gap-2 border-t border-[var(--border-subtle)] p-2 text-left text-sm"><code>{control.id}</code><span>{control.name}</span><ControlStatusBadge status={control.status} /><PersonName id={control.ownerId} /><span>{control.evidenceIds.length}</span><span>{new Date(control.lastReviewed).toLocaleDateString()}</span></button>)}</div></details>)}
      <ControlDrawer controlId={drawer} />
    </div>
  );
}
