import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

function diffLines(left: string, right: string) {
  const leftLines = left.split("\n");
  const rightLines = right.split("\n");
  return Array.from({ length: Math.max(leftLines.length, rightLines.length) }, (_, index) => ({
    left: leftLines[index] ?? "",
    right: rightLines[index] ?? "",
  }));
}

export default function PoliciesPage() {
  const policies = Object.values(useEntitiesStore((state) => state.policies));
  const [activeId, setActiveId] = useState(policies[0]?.id ?? "");
  const [leftVersion, setLeftVersion] = useState("0");
  const [rightVersion, setRightVersion] = useState("1");
  const policy = policies.find((item) => item.id === activeId) ?? policies[0];
  const left = policy?.versions[Number(leftVersion)];
  const right = policy?.versions[Number(rightVersion)];
  const diff = useMemo(() => (left && right ? diffLines(left.content, right.content) : []), [left, right]);
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title="Policies" />
      <div className="grid gap-4 xl:grid-cols-[280px_1fr]">
        <Card className="grid gap-2">
          {policies.map((item) => <button key={item.id} type="button" onClick={() => setActiveId(item.id)} className={`rounded-[var(--radius-control)] px-3 py-2 text-left text-sm ${activeId === item.id ? "bg-[var(--bg-surface-2)]" : ""}`}>{item.title}</button>)}
        </Card>
        {policy ? (
          <Card className="grid gap-4">
            <div className="flex gap-2">
              <Select options={policy.versions.map((version, index) => ({ label: version.version, value: String(index) }))} value={leftVersion} onChange={(event) => setLeftVersion(event.target.value)} />
              <Select options={policy.versions.map((version, index) => ({ label: version.version, value: String(index) }))} value={rightVersion} onChange={(event) => setRightVersion(event.target.value)} />
            </div>
            <div className="grid gap-4 xl:grid-cols-2">
              <div className="grid gap-2">{diff.map((row, index) => <div key={`${row.left}-${index}`} className="rounded-[var(--radius-control)] bg-[var(--danger-bg)] px-2 py-1 text-sm">{row.left}</div>)}</div>
              <div className="grid gap-2">{diff.map((row, index) => <div key={`${row.right}-${index}`} className="rounded-[var(--radius-control)] bg-[var(--success-bg)] px-2 py-1 text-sm">{row.right}</div>)}</div>
            </div>
            <div className="grid gap-2">
              <div className="title-section">Approvers</div>
              {policy.approvers.map((approver) => <div key={approver.id} className="text-sm">{approver.personId} · {approver.status}</div>)}
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
