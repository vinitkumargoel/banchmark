// file: src/pages/Incidents.tsx
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Siren, Table2, GanttChartSquare } from "lucide-react";
import { differenceInHours, format, parseISO } from "date-fns";
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable, FilterBar, FilterSelect, Select, Tabs, EmptyState, StatusDot, type Column } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { PersonInline } from "@/components/grc/PersonInline";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useUrlState } from "@/hooks/useUrlState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { incidentSeverityMeta, incidentStateMeta } from "@/lib/governance";
import { formatDate, daysUntil } from "@/lib/format";
import type { Incident } from "@/types/incidents";
import type { IncidentSeverity, IncidentState } from "@/types/enums";

const SEVS: IncidentSeverity[] = ["sev1", "sev2", "sev3", "sev4"];
const STATES: IncidentState[] = ["open", "investigating", "mitigated", "resolved", "closed"];
const DEFAULTS = { q: "", severity: "", state: "", owner: "", range: "all", view: "table" };
const csv = (v: string): string[] => (v ? v.split(",").filter(Boolean) : []);
const dur = (from: string, to: string | null): string => {
  if (!to) return "—";
  const h = differenceInHours(parseISO(to), parseISO(from));
  return h < 48 ? `${h}h` : `${Math.round(h / 24)}d`;
};

export default function Incidents() {
  const navigate = useNavigate();
  const incidents = useEntitiesStore((s) => s.incidents);
  const people = useEntitiesStore((s) => s.people);
  const peopleMap = usePeopleMap();
  const [state, patch] = useUrlState(DEFAULTS);
  const q = useDebouncedValue(state.q, 150).toLowerCase();
  const sev = csv(state.severity), stt = csv(state.state), ow = csv(state.owner);
  const rangeDays = state.range === "all" ? Infinity : Number(state.range);

  const filtered = useMemo(
    () => incidents.filter((i) => {
      if (q && !`${i.code} ${i.title}`.toLowerCase().includes(q)) return false;
      if (sev.length && !sev.includes(i.severity)) return false;
      if (stt.length && !stt.includes(i.state)) return false;
      if (ow.length && !ow.includes(i.ownerId)) return false;
      if (rangeDays !== Infinity && -daysUntil(i.detectedAt) > rangeDays) return false;
      return true;
    }).sort((a, b) => new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime()),
    [incidents, q, sev, stt, ow, rangeDays],
  );

  const byDay = useMemo(() => {
    const map = new Map<string, Incident[]>();
    for (const i of filtered) { const k = format(parseISO(i.detectedAt), "yyyy-MM-dd"); (map.get(k) ?? map.set(k, []).get(k)!).push(i); }
    return [...map.entries()];
  }, [filtered]);

  const columns: Column<Incident>[] = [
    { key: "code", header: "ID", width: "84px", cell: (i) => <span className="font-mono text-[12px] text-secondary">{i.code}</span> },
    { key: "title", header: "Title", cell: (i) => <span className="text-[13px] font-medium text-primary">{i.title}</span> },
    { key: "severity", header: "Severity", cell: (i) => <StatusBadge meta={incidentSeverityMeta(i.severity)} /> },
    { key: "state", header: "State", cell: (i) => <StatusBadge meta={incidentStateMeta(i.state)} /> },
    { key: "owner", header: "Owner", hideable: true, cell: (i) => <PersonInline person={peopleMap.get(i.ownerId)} /> },
    { key: "detected", header: "Detected", hideable: true, cell: (i) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(i.detectedAt)}</span> },
    { key: "ttm", header: "TTM", align: "right", hideable: true, cell: (i) => <span className="tnum text-[13px]">{dur(i.detectedAt, i.mitigatedAt)}</span> },
    { key: "ttr", header: "TTR", align: "right", hideable: true, cell: (i) => <span className="tnum text-[13px]">{dur(i.detectedAt, i.resolvedAt)}</span> },
  ];
  const active = sev.length + stt.length + ow.length > 0 || state.q !== "" || state.range !== "all";

  return (
    <div>
      <PageHeader title="Incidents" description={`${incidents.length} incidents over the last 9 months`}>
        <div className="pb-3">
          <FilterBar search={state.q} onSearch={(v) => patch({ q: v })} searchPlaceholder="Search incidents…" active={active} onClear={() => patch({ q: "", severity: "", state: "", owner: "", range: "all" })}
            right={<Tabs variant="segmented" value={state.view} onChange={(v) => patch({ view: v })} items={[{ value: "table", label: "Table", icon: <Table2 className="size-3.5" /> }, { value: "timeline", label: "Timeline", icon: <GanttChartSquare className="size-3.5" /> }]} />}>
            <FilterSelect label="Severity" options={SEVS.map((s) => ({ value: s, label: incidentSeverityMeta(s).label }))} selected={sev} onChange={(v) => patch({ severity: v.join(",") })} />
            <FilterSelect label="State" options={STATES.map((s) => ({ value: s, label: incidentStateMeta(s).label }))} selected={stt} onChange={(v) => patch({ state: v.join(",") })} />
            <FilterSelect label="Owner" options={people.map((p) => ({ value: p.id, label: p.name }))} selected={ow} onChange={(v) => patch({ owner: v.join(",") })} />
            <Select aria-label="Date range" className="w-36" value={state.range} onChange={(e) => patch({ range: e.target.value })} options={[{ value: "all", label: "All time" }, { value: "7", label: "Last 7 days" }, { value: "30", label: "Last 30 days" }, { value: "90", label: "Last 90 days" }]} />
          </FilterBar>
        </div>
      </PageHeader>

      <div className="p-4 sm:p-6">
        {filtered.length === 0 ? (
          <EmptyState icon={Siren} title="No incidents match these filters" description="Adjust the severity, state or date range filters." />
        ) : state.view === "timeline" ? (
          <div className="space-y-5">
            {byDay.map(([day, items]) => (
              <div key={day}>
                <p className="overline mb-2 text-tertiary">{format(parseISO(day), "EEEE, d MMM yyyy")}</p>
                <div className="space-y-2 border-l border-subtle pl-4">
                  {items.map((i) => (
                    <button key={i.id} type="button" onClick={() => navigate(`/app/incidents/${i.id}`)} className="relative flex w-full items-center gap-3 rounded-control border border-subtle bg-surface p-2.5 text-left hover:bg-surface-2">
                      <span className="absolute -left-[22px]"><StatusDot tone={incidentSeverityMeta(i.severity).dot} /></span>
                      <span className="font-mono text-[11px] text-tertiary">{i.code}</span>
                      <span className="min-w-0 flex-1 truncate text-[13px] text-primary">{i.title}</span>
                      <StatusBadge meta={incidentStateMeta(i.state)} />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <DataTable ariaLabel="Incidents" rows={filtered} columns={columns} rowId={(i) => i.id} onRowClick={(i) => navigate(`/app/incidents/${i.id}`)} columnMenu />
        )}
      </div>
    </div>
  );
}
