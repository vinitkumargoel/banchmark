import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { PersonName } from "../../components/grc/PersonName";
import { PolicyBadge } from "../../components/grc/StatusPills";
import { Card, Select } from "../../components/ui";
import { useEntitiesStore } from "../../stores/entities";
import type { Policy } from "../../types/domain";

export default function PoliciesPage() {
  const policies = useEntitiesStore(useShallow((state) => Object.values(state.policies)));
  const [selected, setSelected] = useState(policies[0]?.id ?? "");
  const policy = policies.find((item) => item.id === selected) ?? policies[0];
  return (
    <div className="page">
      <h1 className="page-title">Policies</h1>
      <div className="grid gap-3 lg:grid-cols-[360px_1fr]">
        <Card>{["Security", "Privacy", "Operations", "People"].map((category) => <div key={category} className="mb-3"><div className="label mb-1">{category}</div>{policies.filter((policyItem) => policyItem.category === category).map((policyItem) => <button key={policyItem.id} type="button" onClick={() => setSelected(policyItem.id)} className="flex w-full items-center justify-between rounded p-2 text-left hover:bg-[var(--bg-surface-2)]"><span>{policyItem.title}</span><PolicyBadge state={policyItem.state} /></button>)}</div>)}</Card>
        {policy ? <PolicyDetail policy={policy} /> : null}
      </div>
    </div>
  );
}

function PolicyDetail({ policy }: { policy: Policy }) {
  const [left, setLeft] = useState(policy.versions[0]?.id ?? "");
  const [right, setRight] = useState(policy.versions[1]?.id ?? policy.versions[0]?.id ?? "");
  const a = policy.versions.find((version) => version.id === left) ?? policy.versions[0];
  const b = policy.versions.find((version) => version.id === right) ?? policy.versions[0];
  return <Card className="grid gap-3"><div className="flex items-center justify-between"><h2 className="section-title">{policy.title}</h2><PolicyBadge state={policy.state} /></div><div className="grid gap-2 md:grid-cols-2"><Select value={left} onChange={(event) => setLeft(event.target.value)}>{policy.versions.map((version) => <option key={version.id} value={version.id}>{version.version}</option>)}</Select><Select value={right} onChange={(event) => setRight(event.target.value)}>{policy.versions.map((version) => <option key={version.id} value={version.id}>{version.version}</option>)}</Select></div><Diff left={a?.content ?? ""} right={b?.content ?? ""} /><div><h3 className="font-semibold">Approvers</h3>{policy.approvers.map((approver) => <div key={approver.personId} className="flex justify-between border-b border-[var(--border-subtle)] py-2"><PersonName id={approver.personId} /><span>{approver.approved ? "Approved" : "Pending"}</span></div>)}</div></Card>;
}

function Diff({ left, right }: { left: string; right: string }) {
  const l = left.split("\n");
  const r = right.split("\n");
  const rows = Array.from({ length: Math.max(l.length, r.length) }, (_, index) => ({ left: l[index] ?? "", right: r[index] ?? "" }));
  return <div className="grid gap-1 text-sm">{rows.map((row, index) => <div key={`${row.left}-${index}`} className="grid grid-cols-2 gap-2"><pre className={row.left !== row.right ? "rounded bg-[var(--danger-bg)] p-2 whitespace-pre-wrap" : "rounded bg-[var(--bg-surface-2)] p-2 whitespace-pre-wrap"}>- {row.left}</pre><pre className={row.left !== row.right ? "rounded bg-[var(--success-bg)] p-2 whitespace-pre-wrap" : "rounded bg-[var(--bg-surface-2)] p-2 whitespace-pre-wrap"}>+ {row.right}</pre></div>)}</div>;
}
