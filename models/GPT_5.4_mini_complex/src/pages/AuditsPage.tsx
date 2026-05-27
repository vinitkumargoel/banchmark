import { useState } from "react";
import { Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Badge, Card, Tabs } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

const states = ["scoping", "fieldwork", "remediation", "issued", "closed"] as const;

export function AuditsPage(): JSX.Element {
  const audits = useEntitiesStore(useShallow((state) => Object.values(state.audits)));
  const [tab, setTab] = useState<(typeof states)[number]>("fieldwork");
  const filtered = audits.filter((audit) => audit.state === tab);
  return <PageFrame title="Audits"><div className="space-y-4"><Tabs tabs={states.map((state) => ({ id: state, label: state }))} activeId={tab} onChange={(id) => setTab(id as (typeof states)[number])} /><div className="space-y-2">{filtered.map((audit) => <Link key={audit.id} to={`/app/audits/${audit.id}`}><Card className="flex items-center justify-between p-[var(--card-pad)]"><div><div className="font-medium">{audit.name}</div><div className="text-sm text-[var(--text-secondary)]">{audit.frameworkKey}</div></div><Badge tone="neutral">{audit.state}</Badge></Card></Link>)}</div></div></PageFrame>;
}
