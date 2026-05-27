import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Card, Tabs } from "../../components/ui";
import { auditStateLabel } from "../../types";
import { useEntitiesStore } from "../../stores";

const states = ["scoping", "fieldwork", "remediation", "issued", "closed"] as const;

export function AuditsPage() {
  const auditsMap = useEntitiesStore((state) => state.audits);
  const people = useEntitiesStore((state) => state.people);
  const audits = useMemo(() => Object.values(auditsMap), [auditsMap]);
  const [state, setState] = useState<(typeof states)[number]>("fieldwork");
  const rows = useMemo(() => audits.filter((audit) => audit.state === state), [audits, state]);
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Audits</h1>
      <Tabs value={state} onChange={(next) => setState(next as (typeof states)[number])} tabs={states.map((item) => ({ key: item, label: auditStateLabel(item) }))} />
      <Card className="overflow-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-[var(--bg-surface-2)] text-[var(--text-secondary)]">
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Framework</th>
              <th className="px-3 py-2 text-left">State</th>
              <th className="px-3 py-2 text-left">Lead auditor</th>
              <th className="px-3 py-2 text-left">Owner</th>
              <th className="px-3 py-2 text-left">Open findings</th>
              <th className="px-3 py-2 text-left">Evidence completion</th>
              <th className="px-3 py-2 text-left">Next milestone</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((audit) => (
              <tr key={audit.id} className="border-t border-[var(--border-subtle)]">
                <td className="px-3 py-2">
                  <Link to={`/app/audits/${audit.id}`} className="hover:underline">
                    {audit.name}
                  </Link>
                </td>
                <td className="px-3 py-2">{audit.framework.toUpperCase()}</td>
                <td className="px-3 py-2"><Badge>{audit.state}</Badge></td>
                <td className="px-3 py-2">{audit.leadAuditor}</td>
                <td className="px-3 py-2">{people[audit.ownerId]?.name}</td>
                <td className="px-3 py-2 tabular">{audit.findings.filter((finding) => finding.status !== "closed").length}</td>
                <td className="px-3 py-2 tabular">{Math.round((audit.evidenceRequests.filter((request) => request.status === "accepted").length / audit.evidenceRequests.length) * 100)}%</td>
                <td className="px-3 py-2">{new Date(audit.milestones[0]?.at ?? Date.now()).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
