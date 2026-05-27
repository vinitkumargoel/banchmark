import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { Card } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

export function PoliciesPage(): JSX.Element {
  const policies = useEntitiesStore(useShallow((state) => Object.values(state.policies)));
  const [policy, setPolicy] = useState(policies[0]?.id ?? "");
  const selected = policies.find((item) => item.id === policy) ?? policies[0];
  return <PageFrame title="Policies"><div className="space-y-4"><div className="space-y-2">{policies.map((item) => <Card key={item.id} className="p-[var(--card-pad)]" onClick={() => setPolicy(item.id)}><div className="font-medium">{item.title}</div><div className="text-sm text-[var(--text-secondary)]">{item.category}</div></Card>)}</div>{selected ? <Card className="p-[var(--card-pad)]"><div className="text-sm font-medium">{selected.title}</div><div className="mt-3 grid gap-3 md:grid-cols-2">{selected.versions.map((version) => <div key={version.id} className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] p-3 text-sm"><div className="font-medium">{version.label}</div><pre className="mt-2 whitespace-pre-wrap text-xs text-[var(--text-secondary)]">{version.body}</pre></div>)}</div></Card> : null}</div></PageFrame>;
}
