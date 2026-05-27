import { useMemo, useState } from "react";
import { Badge, Card, Select } from "../../components/ui";
import { useEntitiesStore } from "../../stores";

function lineDiff(left: string, right: string): Array<{ type: "same" | "add" | "remove"; text: string }> {
  const leftLines = left.split("\n");
  const rightLines = right.split("\n");
  const all = Array.from(new Set([...leftLines, ...rightLines]));
  return all.map((line) => ({
    text: line,
    type: !leftLines.includes(line) ? "add" : !rightLines.includes(line) ? "remove" : "same"
  }));
}

export function PoliciesPage() {
  const policiesMap = useEntitiesStore((state) => state.policies);
  const people = useEntitiesStore((state) => state.people);
  const policies = useMemo(() => Object.values(policiesMap), [policiesMap]);
  const groups = useMemo(() => {
    return policies.reduce<Record<string, typeof policies>>((acc, policy) => {
      acc[policy.category] = [...(acc[policy.category] ?? []), policy];
      return acc;
    }, {});
  }, [policies]);
  const [selected, setSelected] = useState(policies[0]?.id ?? "");
  const policy = policies.find((item) => item.id === selected) ?? policies[0];
  const [leftVersion, setLeftVersion] = useState(policy?.versions[0]?.id ?? "");
  const [rightVersion, setRightVersion] = useState(policy?.versions[policy?.versions.length - 1]?.id ?? "");
  if (!policy) return null;
  const left = policy.versions.find((version) => version.id === leftVersion) ?? policy.versions[0];
  const right = policy.versions.find((version) => version.id === rightVersion) ?? policy.versions[policy.versions.length - 1];
  const diff = lineDiff(left?.content ?? "", right?.content ?? "");
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Policies</h1>
      <div className="grid gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          {Object.entries(groups).map(([category, rows]) => (
            <section key={category} className="mb-3">
              <div className="label">{category}</div>
              <div className="space-y-1">
                {rows.map((item) => (
                  <button key={item.id} type="button" onClick={() => setSelected(item.id)} className={`block w-full rounded-[6px] px-2 py-1 text-left text-sm ${item.id === selected ? "bg-[var(--bg-surface-2)]" : ""}`}>
                    {item.title}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </Card>
        <Card className="space-y-3 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold">{policy.title}</h2>
            <Badge>{policy.status}</Badge>
            <Select value={leftVersion} onChange={(event) => setLeftVersion(event.target.value)} className="w-32">
              {policy.versions.map((version) => (
                <option key={version.id} value={version.id}>
                  {version.version}
                </option>
              ))}
            </Select>
            <Select value={rightVersion} onChange={(event) => setRightVersion(event.target.value)} className="w-32">
              {policy.versions.map((version) => (
                <option key={version.id} value={version.id}>
                  {version.version}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="rounded-[6px] border border-[var(--border-subtle)] p-2 font-mono text-xs whitespace-pre-wrap">{left?.content}</div>
            <div className="rounded-[6px] border border-[var(--border-subtle)] p-2 font-mono text-xs whitespace-pre-wrap">{right?.content}</div>
          </div>
          <div className="space-y-1 font-mono text-xs">
            {diff.map((line, index) => (
              <div key={`${line.text}-${index}`} className={`rounded-[4px] px-1 py-0.5 ${line.type === "add" ? "bg-[var(--success-bg)]" : line.type === "remove" ? "bg-[var(--danger-bg)]" : ""}`}>
                {line.type === "add" ? "+" : line.type === "remove" ? "-" : " "} {line.text}
              </div>
            ))}
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold">Approvers</h3>
            <div className="space-y-1 text-sm">
              {policy.approvers.map((approver) => (
                <div key={approver.id} className="flex items-center gap-2">
                  <span>{people[approver.personId]?.name}</span>
                  <Badge>{approver.status}</Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
