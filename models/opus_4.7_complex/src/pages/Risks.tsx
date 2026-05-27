// file: src/pages/Risks.tsx
import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus, TriangleAlert, Table2, Grid3x3, X } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable, FilterBar, FilterSelect, SavedViewsTabs, Tabs, Badge, EmptyState, buttonStyles, type Column, type ViewTab } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { PersonInline } from "@/components/grc/PersonInline";
import { RiskHeatmap } from "@/components/grc/RiskHeatmap";
import { RiskDrawer } from "@/components/grc/RiskDrawer";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useViewsStore, savedViewsForPage } from "@/stores/viewsStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useUrlState } from "@/hooks/useUrlState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useEntityDrawer } from "@/hooks/useEntityDrawer";
import { riskStatusMeta } from "@/lib/status";
import { riskBand, type RiskBand } from "@/lib/risk";
import { formatDate } from "@/lib/format";
import { FRAMEWORK_KEYS, FRAMEWORK_LABEL } from "@/lib/frameworkMeta";
import type { Risk } from "@/types/risks";
import type { FrameworkKey, RiskStatus } from "@/types/enums";

const DEFAULTS = { q: "", status: "", owner: "", framework: "", severity: "", cell: "", view: "table", sort: "code:asc" };
const TAB_KEYS = ["q", "status", "owner", "framework", "severity", "sort"] as const;
const BAND_TONE: Record<RiskBand, "danger" | "warning" | "info" | "success"> = { critical: "danger", high: "warning", medium: "info", low: "success" };
const STATUSES: RiskStatus[] = ["identified", "assessed", "mitigating", "accepted", "closed"];
const BANDS: RiskBand[] = ["critical", "high", "medium", "low"];
const csv = (v: string): string[] => (v ? v.split(",").filter(Boolean) : []);

function sortVal(r: Risk, key: string, names: Map<string, string>): string | number {
  switch (key) {
    case "title": return r.title.toLowerCase();
    case "owner": return names.get(r.ownerId) ?? "";
    case "likelihood": return r.likelihood;
    case "impact": return r.impact;
    case "inherentScore": return r.inherentScore;
    case "residualScore": return r.residualScore;
    case "status": return r.status;
    case "nextReview": return new Date(r.nextReview).getTime();
    default: return r.code;
  }
}

export default function Risks() {
  const location = useLocation();
  const risks = useEntitiesStore((s) => s.risks);
  const controls = useEntitiesStore((s) => s.controls);
  const people = useEntitiesStore((s) => s.people);
  const currentUserId = useEntitiesStore((s) => s.currentUserId);
  const allViews = useViewsStore((s) => s.savedViews);
  const saved = useMemo(() => savedViewsForPage(allViews, "risks"), [allViews]);
  const addSavedView = useViewsStore((s) => s.addSavedView);
  const removeSavedView = useViewsStore((s) => s.removeSavedView);
  const peopleMap = usePeopleMap();
  const drawer = useEntityDrawer();
  const [state, patch] = useUrlState(DEFAULTS);
  const q = useDebouncedValue(state.q, 150).toLowerCase();
  const nameMap = useMemo(() => new Map(people.map((p) => [p.id, p.name.toLowerCase()])), [people]);
  const controlFw = useMemo(() => new Map(controls.map((c) => [c.id, new Set(c.frameworkRequirements.map((r) => r.framework))])), [controls]);

  const st = csv(state.status), ow = csv(state.owner), fw = csv(state.framework), sev = csv(state.severity);
  const [sortKey, sortDir] = state.sort.split(":") as [string, "asc" | "desc"];
  const cell = state.cell ? state.cell.split(":").map(Number) : null;

  const filtered = useMemo(() => {
    const rows = risks.filter((r) => {
      if (q && !`${r.code} ${r.title}`.toLowerCase().includes(q)) return false;
      if (st.length && !st.includes(r.status)) return false;
      if (ow.length && !ow.includes(r.ownerId)) return false;
      if (sev.length && !sev.includes(riskBand(r.inherentScore))) return false;
      if (fw.length && !r.linkedControlIds.some((id) => fw.some((f) => controlFw.get(id)?.has(f as FrameworkKey)))) return false;
      if (cell && (r.likelihood !== cell[0] || r.impact !== cell[1])) return false;
      return true;
    });
    rows.sort((a, b) => { const av = sortVal(a, sortKey, nameMap), bv = sortVal(b, sortKey, nameMap); const c = av < bv ? -1 : av > bv ? 1 : 0; return sortDir === "asc" ? c : -c; });
    return rows;
  }, [risks, q, st, ow, sev, fw, cell, controlFw, sortKey, sortDir, nameMap]);

  const onSort = (key: string) => patch({ sort: `${key}:${sortKey === key && sortDir === "asc" ? "desc" : "asc"}` });
  const builtin = [
    { id: "all", name: "All", query: {} as Record<string, string> },
    { id: "mine", name: "My risks", query: { owner: currentUserId } },
    { id: "high", name: "High & critical", query: { severity: "critical,high" } },
    ...saved.map((v) => ({ id: v.id, name: v.name, query: v.query })),
  ];
  const matches = (query: Record<string, string>) => TAB_KEYS.every((k) => state[k] === (query[k] ?? DEFAULTS[k]));
  const activeTab = builtin.find((t) => matches(t.query))?.id ?? null;
  const applyTab = (id: string) => { const t = builtin.find((x) => x.id === id); if (t) patch({ ...Object.fromEntries(TAB_KEYS.map((k) => [k, t.query[k] ?? DEFAULTS[k]])), cell: "" }); };
  const tabs: ViewTab[] = builtin.map((t) => ({ id: t.id, name: t.name, removable: saved.some((s) => s.id === t.id) }));

  const columns: Column<Risk>[] = [
    { key: "code", header: "ID", sortable: true, width: "84px", cell: (r) => <span className="font-mono text-[12px] text-secondary">{r.code}</span> },
    { key: "title", header: "Title", sortable: true, cell: (r) => <span className="text-[13px] font-medium text-primary">{r.title}</span> },
    { key: "owner", header: "Owner", sortable: true, hideable: true, cell: (r) => <PersonInline person={peopleMap.get(r.ownerId)} /> },
    { key: "likelihood", header: "L", sortable: true, align: "right", hideable: true, cell: (r) => <span className="tnum">{r.likelihood}</span> },
    { key: "impact", header: "I", sortable: true, align: "right", hideable: true, cell: (r) => <span className="tnum">{r.impact}</span> },
    { key: "inherentScore", header: "Inherent", sortable: true, align: "right", cell: (r) => <Badge tone={BAND_TONE[riskBand(r.inherentScore)]}>{r.inherentScore}</Badge> },
    { key: "residualScore", header: "Residual", sortable: true, align: "right", hideable: true, cell: (r) => <Badge tone={BAND_TONE[riskBand(r.residualScore)]}>{r.residualScore}</Badge> },
    { key: "treatment", header: "Treatment", hideable: true, cell: (r) => <span className="text-[13px] capitalize text-secondary">{r.treatment}</span> },
    { key: "status", header: "Status", sortable: true, cell: (r) => <StatusBadge meta={riskStatusMeta(r.status)} /> },
    { key: "nextReview", header: "Next review", sortable: true, hideable: true, cell: (r) => <span className="tnum whitespace-nowrap text-[13px]">{formatDate(r.nextReview)}</span> },
  ];
  const active = st.length + ow.length + fw.length + sev.length > 0 || state.q !== "" || !!state.cell;

  return (
    <div>
      <PageHeader title="Risks" description={`${risks.length} risks in the register`}
        actions={<Link to="/app/risks/new" state={{ backgroundLocation: location }} className={buttonStyles("primary", "md")}><Plus className="size-4" /> New risk</Link>}>
        <div className="space-y-3 pb-3">
          <FilterBar search={state.q} onSearch={(v) => patch({ q: v })} searchPlaceholder="Search risks…" active={active} onClear={() => patch({ q: "", status: "", owner: "", framework: "", severity: "", cell: "" })}
            right={<Tabs variant="segmented" value={state.view} onChange={(v) => patch({ view: v })} items={[{ value: "table", label: "Table", icon: <Table2 className="size-3.5" /> }, { value: "heatmap", label: "Heat map", icon: <Grid3x3 className="size-3.5" /> }]} />}>
            <FilterSelect label="Status" options={STATUSES.map((s) => ({ value: s, label: riskStatusMeta(s).label }))} selected={st} onChange={(v) => patch({ status: v.join(",") })} />
            <FilterSelect label="Severity" options={BANDS.map((b) => ({ value: b, label: b[0]!.toUpperCase() + b.slice(1) }))} selected={sev} onChange={(v) => patch({ severity: v.join(",") })} />
            <FilterSelect label="Owner" options={people.map((p) => ({ value: p.id, label: p.name }))} selected={ow} onChange={(v) => patch({ owner: v.join(",") })} />
            <FilterSelect label="Framework" options={FRAMEWORK_KEYS.map((f) => ({ value: f, label: FRAMEWORK_LABEL[f].short }))} selected={fw} onChange={(v) => patch({ framework: v.join(",") })} />
          </FilterBar>
          <SavedViewsTabs tabs={tabs} activeId={activeTab} onSelect={applyTab} onRemove={removeSavedView}
            onSaveCurrent={(name) => addSavedView({ id: `sv-${Date.now()}`, name, page: "risks", query: Object.fromEntries(TAB_KEYS.filter((k) => state[k] !== DEFAULTS[k]).map((k) => [k, state[k]])) })} />
        </div>
      </PageHeader>

      <div className="p-4 sm:p-6">
        {state.view === "heatmap" ? (
          <div className="space-y-4">
            {cell && <button type="button" onClick={() => patch({ cell: "" })} className="inline-flex items-center gap-1 rounded-control border border-default bg-surface px-2 py-1 text-[12px] text-secondary hover:bg-surface-2"><X className="size-3" /> Cell filter: L{cell[0]} × I{cell[1]} ({filtered.length})</button>}
            <RiskHeatmap risks={risks} selected={cell ? { likelihood: cell[0]!, impact: cell[1]! } : null} onSelect={(l, i) => patch({ cell: `${l}:${i}` })} />
            {cell && (
              <DataTable ariaLabel="Risks in cell" rows={filtered} columns={columns} rowId={(r) => r.id} onRowClick={(r) => drawer.open("risk", r.id)} empty={<EmptyState icon={TriangleAlert} title="No risks in this cell" />} />
            )}
          </div>
        ) : (
          <DataTable ariaLabel="Risks" rows={filtered} columns={columns} rowId={(r) => r.id} sortKey={sortKey} sortDir={sortDir} onSort={onSort} onRowClick={(r) => drawer.open("risk", r.id)} columnMenu
            empty={<EmptyState icon={TriangleAlert} title="No risks match these filters" description="Adjust the filters or clear the heat-map cell to see more risks." />} />
        )}
      </div>
      {drawer.drawer?.type === "risk" && <RiskDrawer riskId={drawer.drawer.id} onClose={drawer.close} />}
    </div>
  );
}
