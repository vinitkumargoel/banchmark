// file: src/pages/Controls.tsx
import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus, ShieldCheck, Table2, Columns3 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable, FilterBar, FilterSelect, SavedViewsTabs, Kanban, Tabs, EmptyState, Avatar, buttonStyles, type ViewTab, type KanbanColumn } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useViewsStore, savedViewsForPage } from "@/stores/viewsStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useUrlState } from "@/hooks/useUrlState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useTableSelection } from "@/hooks/useTableSelection";
import { useEntityDrawer } from "@/hooks/useEntityDrawer";
import { controlStatusMeta } from "@/lib/status";
import { CONTROL_STATUS_ORDER, type EvidenceStatus } from "@/types/enums";
import { FRAMEWORK_KEYS, FRAMEWORK_LABEL } from "@/lib/frameworkMeta";
import { controlColumns, controlSortValue } from "@/components/grc/controlColumns";
import { ControlBulkBar } from "@/components/grc/ControlBulkBar";
import { ControlDrawer } from "@/components/grc/ControlDrawer";
import { FrameworkChips } from "@/components/grc/FrameworkChips";
import type { Control } from "@/types/controls";

const DEFAULTS = { q: "", framework: "", status: "", owner: "", evidence: "", view: "table", sort: "code:asc" };
const TAB_KEYS = ["q", "framework", "status", "owner", "evidence", "sort"] as const;
const csv = (v: string): string[] => (v ? v.split(",").filter(Boolean) : []);

export default function Controls() {
  const location = useLocation();
  const controls = useEntitiesStore((s) => s.controls);
  const evidence = useEntitiesStore((s) => s.evidence);
  const people = useEntitiesStore((s) => s.people);
  const currentUserId = useEntitiesStore((s) => s.currentUserId);
  const setStatus = useEntitiesStore((s) => s.setControlStatus);
  const allViews = useViewsStore((s) => s.savedViews);
  const saved = useMemo(() => savedViewsForPage(allViews, "controls"), [allViews]);
  const addSavedView = useViewsStore((s) => s.addSavedView);
  const removeSavedView = useViewsStore((s) => s.removeSavedView);
  const peopleMap = usePeopleMap();
  const selection = useTableSelection();
  const drawer = useEntityDrawer();
  const [state, patch] = useUrlState(DEFAULTS);
  const debouncedQ = useDebouncedValue(state.q, 150).toLowerCase();

  const evStatusByControl = useMemo(() => {
    const map = new Map<string, Set<EvidenceStatus>>();
    for (const e of evidence) for (const cid of e.controlIds) (map.get(cid) ?? map.set(cid, new Set()).get(cid)!).add(e.status);
    return map;
  }, [evidence]);

  const [sortKey, sortDir] = state.sort.split(":") as [string, "asc" | "desc"];
  const fw = csv(state.framework), st = csv(state.status), ow = csv(state.owner), ev = csv(state.evidence);

  const filtered = useMemo(() => {
    const rows = controls.filter((c) => {
      if (debouncedQ && !`${c.code} ${c.name}`.toLowerCase().includes(debouncedQ)) return false;
      if (fw.length && !c.frameworkRequirements.some((r) => fw.includes(r.framework))) return false;
      if (st.length && !st.includes(c.status)) return false;
      if (ow.length && !ow.includes(c.ownerId)) return false;
      if (ev.length) {
        const set = evStatusByControl.get(c.id);
        const ok = ev.some((f) => (f === "none" ? c.evidenceIds.length === 0 : set?.has(f as EvidenceStatus)));
        if (!ok) return false;
      }
      return true;
    });
    rows.sort((a, b) => {
      const av = controlSortValue(a, sortKey, peopleMap), bv = controlSortValue(b, sortKey, peopleMap);
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === "asc" ? cmp : -cmp;
    });
    return rows;
  }, [controls, debouncedQ, fw, st, ow, ev, evStatusByControl, sortKey, sortDir, peopleMap]);

  const onSort = (key: string) => patch({ sort: `${key}:${sortKey === key && sortDir === "asc" ? "desc" : "asc"}` });

  const builtinTabs: Array<{ id: string; name: string; query: Record<string, string> }> = [
    { id: "all", name: "All", query: {} },
    { id: "mine", name: "My controls", query: { owner: currentUserId } },
    { id: "failing", name: "Failing", query: { status: "failing" } },
    { id: "noev", name: "No evidence", query: { evidence: "none" } },
    ...saved.map((v) => ({ id: v.id, name: v.name, query: v.query })),
  ];
  const matchesTab = (q: Record<string, string>) => TAB_KEYS.every((k) => state[k] === (q[k] ?? DEFAULTS[k]));
  const activeTab = builtinTabs.find((t) => matchesTab(t.query))?.id ?? null;
  const applyTab = (id: string) => {
    const t = builtinTabs.find((x) => x.id === id);
    if (t) patch(Object.fromEntries(TAB_KEYS.map((k) => [k, t.query[k] ?? DEFAULTS[k]])));
  };
  const tabs: ViewTab[] = builtinTabs.map((t) => ({ id: t.id, name: t.name, removable: saved.some((s) => s.id === t.id) }));

  const columns = controlColumns(peopleMap);
  const boardColumns: KanbanColumn[] = CONTROL_STATUS_ORDER.map((s) => ({ id: s, title: controlStatusMeta(s).label, tone: controlStatusMeta(s).dot }));
  const active = fw.length + st.length + ow.length + ev.length > 0 || state.q !== "";

  return (
    <div>
      <PageHeader
        title="Controls"
        description={`${controls.length} internal controls mapped across your frameworks`}
        actions={<Link to="/app/controls/new" state={{ backgroundLocation: location }} className={buttonStyles("primary", "md")}><Plus className="size-4" /> New control</Link>}
      >
        <div className="space-y-3 pb-3">
          <FilterBar
            search={state.q}
            onSearch={(v) => patch({ q: v })}
            searchPlaceholder="Search controls…"
            onClear={() => patch({ q: "", framework: "", status: "", owner: "", evidence: "" })}
            active={active}
            right={
              <Tabs
                variant="segmented"
                value={state.view}
                onChange={(v) => patch({ view: v })}
                items={[{ value: "table", label: "Table", icon: <Table2 className="size-3.5" /> }, { value: "board", label: "Board", icon: <Columns3 className="size-3.5" /> }]}
              />
            }
          >
            <FilterSelect label="Framework" options={FRAMEWORK_KEYS.map((f) => ({ value: f, label: FRAMEWORK_LABEL[f].short }))} selected={fw} onChange={(v) => patch({ framework: v.join(",") })} />
            <FilterSelect label="Status" options={CONTROL_STATUS_ORDER.map((s) => ({ value: s, label: controlStatusMeta(s).label }))} selected={st} onChange={(v) => patch({ status: v.join(",") })} />
            <FilterSelect label="Owner" options={people.map((p) => ({ value: p.id, label: p.name }))} selected={ow} onChange={(v) => patch({ owner: v.join(",") })} />
            <FilterSelect label="Evidence" options={[{ value: "current", label: "Current" }, { value: "expiring_soon", label: "Expiring soon" }, { value: "expired", label: "Expired" }, { value: "missing", label: "Missing" }, { value: "none", label: "No evidence" }]} selected={ev} onChange={(v) => patch({ evidence: v.join(",") })} />
          </FilterBar>
          <SavedViewsTabs
            tabs={tabs}
            activeId={activeTab}
            onSelect={applyTab}
            onRemove={removeSavedView}
            onSaveCurrent={(name) => addSavedView({ id: `sv-${Date.now()}`, name, page: "controls", query: Object.fromEntries(TAB_KEYS.filter((k) => state[k] !== DEFAULTS[k]).map((k) => [k, state[k]])) })}
          />
        </div>
      </PageHeader>

      <div className="p-4 sm:p-6">
        {state.view === "board" ? (
          <Kanban
            columns={boardColumns}
            items={filtered}
            itemId={(c) => c.id}
            columnOf={(c) => c.status}
            onMove={(id, col) => setStatus(id, col as Control["status"])}
            renderCard={(c) => (
              <button type="button" onClick={() => drawer.open("control", c.id)} className="w-full text-left">
                <p className="font-mono text-[11px] text-tertiary">{c.code}</p>
                <p className="mt-0.5 line-clamp-2 text-[13px] font-medium text-primary">{c.name}</p>
                <div className="mt-2 flex items-center justify-between">
                  <FrameworkChips frameworks={c.frameworkRequirements.map((r) => r.framework)} max={2} />
                  <Avatar name={peopleMap.get(c.ownerId)?.name ?? "?"} size="xs" decorative />
                </div>
              </button>
            )}
          />
        ) : (
          <DataTable
            ariaLabel="Controls"
            rows={filtered}
            columns={columns}
            rowId={(c) => c.id}
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={onSort}
            selection={selection}
            onRowClick={(c) => drawer.open("control", c.id)}
            columnMenu
            empty={<EmptyState icon={ShieldCheck} title="No controls match these filters" description="Try clearing a filter or adjusting your search to see more controls." />}
          />
        )}
      </div>

      <ControlBulkBar selectedIds={[...selection.selected]} onDone={selection.clear} />
      {drawer.drawer?.type === "control" && <ControlDrawer controlId={drawer.drawer.id} onClose={drawer.close} />}
    </div>
  );
}
