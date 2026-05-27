// file: src/components/grc/PolicyDrawer.tsx
import { useMemo, useState } from "react";
import { Check, Clock, X } from "lucide-react";
import { Drawer, Select, Avatar } from "@/components/ui";
import { StatusBadge } from "./StatusBadge";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { policyStateMeta } from "@/lib/governance";
import { diffLines } from "@/lib/diff";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

const APPROVAL_ICON = { approved: Check, pending: Clock, rejected: X } as const;
const APPROVAL_TONE = { approved: "text-success", pending: "text-warning", rejected: "text-danger" } as const;

export function PolicyDrawer({ policyId, onClose }: { policyId: string | null; onClose: () => void }) {
  const policy = useEntitiesStore((s) => s.policies.find((p) => p.id === policyId));
  const peopleMap = usePeopleMap();
  const versions = policy?.versions ?? [];
  const [baseId, setBaseId] = useState("");
  const [compareId, setCompareId] = useState("");

  const base = versions.find((v) => v.id === baseId) ?? versions[0];
  const compare = versions.find((v) => v.id === compareId) ?? versions[versions.length - 1];
  const rows = useMemo(() => (base && compare ? diffLines(base.content, compare.content) : []), [base, compare]);
  if (!policy) return null;

  return (
    <Drawer open={policy != null} onClose={onClose} width={760} title={policy.code}
      headerAccessory={<StatusBadge meta={policyStateMeta(policy.state)} />}>
      <div className="space-y-5 p-4">
        <div>
          <h3 className="text-sm font-semibold text-primary">{policy.name}</h3>
          <p className="text-[12px] text-tertiary">{policy.category} · next review {formatDate(policy.nextReview)}</p>
        </div>

        <div>
          <p className="overline mb-2 text-tertiary">Approvers</p>
          <div className="flex flex-wrap gap-3">
            {policy.approvers.map((a) => {
              const Icon = APPROVAL_ICON[a.status];
              return (
                <span key={a.personId} className="inline-flex items-center gap-1.5 rounded-control border border-subtle bg-surface px-2 py-1 text-[12px] text-secondary">
                  <Avatar name={peopleMap.get(a.personId)?.name ?? "?"} size="xs" decorative />
                  {peopleMap.get(a.personId)?.name}
                  <Icon className={cn("size-3.5", APPROVAL_TONE[a.status])} aria-label={a.status} />
                </span>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <p className="overline text-tertiary">Compare versions</p>
            <Select aria-label="Base version" className="w-40" value={base?.id ?? ""} onChange={(e) => setBaseId(e.target.value)} options={versions.map((v) => ({ value: v.id, label: `v${v.version}` }))} />
            <span className="text-tertiary">→</span>
            <Select aria-label="Compare version" className="w-40" value={compare?.id ?? ""} onChange={(e) => setCompareId(e.target.value)} options={versions.map((v) => ({ value: v.id, label: `v${v.version}` }))} />
          </div>
          <div className="overflow-hidden rounded-card border border-subtle font-mono text-[12px]">
            <div className="grid grid-cols-2 border-b border-subtle bg-surface-2">
              <span className="border-r border-subtle px-2 py-1 text-tertiary">v{base?.version}</span>
              <span className="px-2 py-1 text-tertiary">v{compare?.version}</span>
            </div>
            {rows.map((row, idx) => (
              <div key={idx} className="grid grid-cols-2 border-b border-subtle last:border-0">
                <span className={cn("border-r border-subtle px-2 py-0.5 whitespace-pre-wrap break-words", row.type === "del" && "bg-danger-soft text-danger")}>{row.left ?? ""}</span>
                <span className={cn("px-2 py-0.5 whitespace-pre-wrap break-words", row.type === "add" && "bg-success-soft text-success")}>{row.right ?? ""}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Drawer>
  );
}
