// file: src/pages/Audits.tsx
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable, Tabs, EmptyState, type Column, type TabItem } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { FrameworkChip } from "@/components/grc/FrameworkChips";
import { PersonInline } from "@/components/grc/PersonInline";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useUrlState } from "@/hooks/useUrlState";
import { auditStateMeta } from "@/lib/governance";
import { AUDIT_STATE_ORDER, type AuditState, type FrameworkKey } from "@/types/enums";
import { formatDate, pct } from "@/lib/format";
import type { Audit } from "@/types/audits";

const openFindings = (a: Audit): number => a.findings.filter((f) => f.status === "open" || f.status === "in_remediation").length;
const evidencePct = (a: Audit): number => pct(a.evidenceRequests.filter((r) => r.status === "accepted").length, a.evidenceRequests.length);

export default function Audits() {
  const navigate = useNavigate();
  const audits = useEntitiesStore((s) => s.audits);
  const peopleMap = usePeopleMap();
  const [state, patch] = useUrlState({ state: "" });

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const a of audits) c[a.state] = (c[a.state] ?? 0) + 1;
    return c;
  }, [audits]);
  const filtered = state.state ? audits.filter((a) => a.state === state.state) : audits;

  const tabs: TabItem[] = [
    { value: "", label: "All", count: audits.length },
    ...AUDIT_STATE_ORDER.map((s) => ({ value: s, label: auditStateMeta(s).label, count: counts[s] ?? 0 })),
  ];

  const columns: Column<Audit>[] = [
    { key: "name", header: "Audit", cell: (a) => <span className="text-[13px] font-medium text-primary">{a.name}</span> },
    { key: "framework", header: "Framework", hideable: true, cell: (a) => <FrameworkChip framework={a.framework as FrameworkKey} /> },
    { key: "state", header: "State", cell: (a) => <StatusBadge meta={auditStateMeta(a.state)} /> },
    { key: "lead", header: "Lead auditor", hideable: true, cell: (a) => <span className="text-[13px] text-secondary">{a.leadAuditor} · {a.firmName}</span> },
    { key: "owner", header: "Owner", hideable: true, cell: (a) => <PersonInline person={peopleMap.get(a.ownerId)} /> },
    { key: "scope", header: "Scope", hideable: true, cell: (a) => <span className="tnum whitespace-nowrap text-[12px] text-secondary">{formatDate(a.scopeStart)} → {formatDate(a.scopeEnd)}</span> },
    { key: "findings", header: "Open findings", align: "right", cell: (a) => <span className="tnum">{openFindings(a)}</span> },
    { key: "evidence", header: "Evidence", align: "right", hideable: true, cell: (a) => <span className="tnum text-[13px]">{evidencePct(a)}%</span> },
  ];

  return (
    <div>
      <PageHeader title="Audits" description={`${audits.length} external assessments`}>
        <div className="pb-3"><Tabs items={tabs} value={state.state} onChange={(v) => patch({ state: v as AuditState | "" })} /></div>
      </PageHeader>
      <div className="p-4 sm:p-6">
        <DataTable ariaLabel="Audits" rows={filtered} columns={columns} rowId={(a) => a.id} onRowClick={(a) => navigate(`/app/audits/${a.id}`)} columnMenu
          empty={<EmptyState icon={ClipboardCheck} title="No audits in this state" description="Switch tabs to see audits at other stages." />} />
      </div>
    </div>
  );
}
