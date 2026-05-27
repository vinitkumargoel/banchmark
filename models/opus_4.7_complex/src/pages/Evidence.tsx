// file: src/pages/Evidence.tsx
import { useMemo } from "react";
import { Paperclip, Table2, CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable, FilterBar, FilterSelect, Tabs, Badge, EmptyState, type Column } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { PersonInline } from "@/components/grc/PersonInline";
import { EvidenceCalendar } from "@/components/grc/EvidenceCalendar";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useUrlState } from "@/hooks/useUrlState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useToast } from "@/stores/toastStore";
import { evidenceStatusMeta } from "@/lib/status";
import { formatDate } from "@/lib/format";
import { FRAMEWORK_KEYS, FRAMEWORK_LABEL } from "@/lib/frameworkMeta";
import type { Evidence } from "@/types/evidence";
import type { EvidenceStatus, EvidenceType, FrameworkKey } from "@/types/enums";

const TYPE_LABEL: Record<EvidenceType, string> = {
  screenshot: "Screenshot", configuration: "Configuration", policy_doc: "Policy doc",
  log_sample: "Log sample", attestation: "Attestation", report: "Report", ticket: "Ticket",
};
const STATUSES: EvidenceStatus[] = ["current", "expiring_soon", "expired", "missing"];
const DEFAULTS = { q: "", type: "", framework: "", status: "", owner: "", view: "table" };
const csv = (v: string): string[] => (v ? v.split(",").filter(Boolean) : []);

export default function EvidencePage() {
  const evidence = useEntitiesStore((s) => s.evidence);
  const controls = useEntitiesStore((s) => s.controls);
  const people = useEntitiesStore((s) => s.people);
  const peopleMap = usePeopleMap();
  const toast = useToast();
  const [state, patch] = useUrlState(DEFAULTS);
  const q = useDebouncedValue(state.q, 150).toLowerCase();

  const controlCode = useMemo(() => new Map(controls.map((c) => [c.id, c.code])), [controls]);
  const controlFw = useMemo(() => {
    const map = new Map<string, Set<FrameworkKey>>();
    for (const c of controls) map.set(c.id, new Set(c.frameworkRequirements.map((r) => r.framework)));
    return map;
  }, [controls]);

  const tp = csv(state.type), fw = csv(state.framework), st = csv(state.status), ow = csv(state.owner);
  const filtered = useMemo(
    () =>
      evidence.filter((e) => {
        if (q && !`${e.code} ${e.name} ${e.source}`.toLowerCase().includes(q)) return false;
        if (tp.length && !tp.includes(e.type)) return false;
        if (st.length && !st.includes(e.status)) return false;
        if (ow.length && !ow.includes(e.ownerId)) return false;
        if (fw.length && !e.controlIds.some((id) => fw.some((f) => controlFw.get(id)?.has(f as FrameworkKey)))) return false;
        return true;
      }),
    [evidence, q, tp, st, ow, fw, controlFw],
  );

  const active = tp.length + fw.length + st.length + ow.length > 0 || state.q !== "";
  const emptyDesc = () => {
    const s = st.length === 1 ? `${evidenceStatusMeta(st[0] as EvidenceStatus).label.toLowerCase()} ` : "";
    const f = fw.length === 1 ? ` for ${FRAMEWORK_LABEL[fw[0] as FrameworkKey].short}` : "";
    return `No ${s}evidence${f} matches the current filters. Try widening your search.`;
  };

  const columns: Column<Evidence>[] = [
    { key: "name", header: "Name", cell: (e) => <span className="text-[13px] font-medium text-primary">{e.name}</span> },
    { key: "type", header: "Type", hideable: true, cell: (e) => <Badge>{TYPE_LABEL[e.type]}</Badge> },
    { key: "controls", header: "Controls", hideable: true, cell: (e) => (
      <span className="flex flex-wrap items-center gap-1">
        {e.controlIds.slice(0, 2).map((id) => <span key={id} className="rounded-chip border border-subtle bg-surface-2 px-1 py-0.5 font-mono text-[10px] text-secondary">{controlCode.get(id)}</span>)}
        {e.controlIds.length > 2 && <span className="text-[11px] text-tertiary">+{e.controlIds.length - 2}</span>}
      </span>
    ) },
    { key: "status", header: "Status", cell: (e) => <StatusBadge meta={evidenceStatusMeta(e.status)} /> },
    { key: "lastCollected", header: "Last collected", hideable: true, cell: (e) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(e.lastCollected)}</span> },
    { key: "nextDue", header: "Next due", hideable: true, cell: (e) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(e.nextDue)}</span> },
    { key: "owner", header: "Owner", hideable: true, cell: (e) => <PersonInline person={peopleMap.get(e.ownerId)} /> },
    { key: "source", header: "Source", hideable: true, cell: (e) => <span className="text-[13px] text-secondary">{e.source}</span> },
  ];

  return (
    <div>
      <PageHeader title="Evidence" description={`${evidence.length} evidence items with renewal cadence`}>
        <div className="pb-3">
          <FilterBar
            search={state.q}
            onSearch={(v) => patch({ q: v })}
            searchPlaceholder="Search evidence…"
            onClear={() => patch({ q: "", type: "", framework: "", status: "", owner: "" })}
            active={active}
            right={
              <Tabs variant="segmented" value={state.view} onChange={(v) => patch({ view: v })}
                items={[{ value: "table", label: "Table", icon: <Table2 className="size-3.5" /> }, { value: "calendar", label: "Calendar", icon: <CalendarDays className="size-3.5" /> }]} />
            }
          >
            <FilterSelect label="Type" options={(Object.keys(TYPE_LABEL) as EvidenceType[]).map((t) => ({ value: t, label: TYPE_LABEL[t] }))} selected={tp} onChange={(v) => patch({ type: v.join(",") })} />
            <FilterSelect label="Framework" options={FRAMEWORK_KEYS.map((f) => ({ value: f, label: FRAMEWORK_LABEL[f].short }))} selected={fw} onChange={(v) => patch({ framework: v.join(",") })} />
            <FilterSelect label="Status" options={STATUSES.map((s) => ({ value: s, label: evidenceStatusMeta(s).label }))} selected={st} onChange={(v) => patch({ status: v.join(",") })} />
            <FilterSelect label="Owner" options={people.map((p) => ({ value: p.id, label: p.name }))} selected={ow} onChange={(v) => patch({ owner: v.join(",") })} />
          </FilterBar>
        </div>
      </PageHeader>

      <div className="p-4 sm:p-6">
        {filtered.length === 0 ? (
          <EmptyState icon={Paperclip} title="No matching evidence" description={emptyDesc()} />
        ) : state.view === "calendar" ? (
          <EvidenceCalendar items={filtered} onSelect={(e) => toast.info(e.name, `${evidenceStatusMeta(e.status).label} · due ${formatDate(e.nextDue)}`)} />
        ) : (
          <DataTable ariaLabel="Evidence" rows={filtered} columns={columns} rowId={(e) => e.id} columnMenu />
        )}
      </div>
    </div>
  );
}
