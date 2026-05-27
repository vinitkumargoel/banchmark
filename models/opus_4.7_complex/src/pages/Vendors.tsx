// file: src/pages/Vendors.tsx
import { useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Plus, Building2, LayoutGrid, Table2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, DataTable, FilterBar, FilterSelect, Tabs, Badge, Progress, Avatar, EmptyState, buttonStyles, type Column } from "@/components/ui";
import { PersonInline } from "@/components/grc/PersonInline";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useUrlState } from "@/hooks/useUrlState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { vendorTierMeta } from "@/lib/governance";
import { currency, dueTag, daysUntil } from "@/lib/format";
import type { Vendor } from "@/types/vendors";
import type { VendorTier } from "@/types/enums";

const DEFAULTS = { q: "", category: "", tier: "", status: "", owner: "", view: "grid" };
const TIERS: VendorTier[] = ["critical", "high", "medium", "low"];
const STATUSES = ["active", "in_review", "offboarding", "archived"];
const csv = (v: string): string[] => (v ? v.split(",").filter(Boolean) : []);

function Renewal({ end }: { end: string }) {
  const soon = daysUntil(end) <= 30;
  return <span className={`text-[12px] ${soon ? "text-warning" : "text-tertiary"}`}>{dueTag(end, "Renews")}</span>;
}

export default function Vendors() {
  const location = useLocation();
  const navigate = useNavigate();
  const vendors = useEntitiesStore((s) => s.vendors);
  const people = useEntitiesStore((s) => s.people);
  const peopleMap = usePeopleMap();
  const [state, patch] = useUrlState(DEFAULTS);
  const q = useDebouncedValue(state.q, 150).toLowerCase();
  const categories = useMemo(() => [...new Set(vendors.map((v) => v.category))], [vendors]);

  const cat = csv(state.category), tr = csv(state.tier), st = csv(state.status), ow = csv(state.owner);
  const filtered = useMemo(
    () => vendors.filter((v) => {
      if (q && !`${v.name} ${v.category}`.toLowerCase().includes(q)) return false;
      if (cat.length && !cat.includes(v.category)) return false;
      if (tr.length && !tr.includes(v.tier)) return false;
      if (st.length && !st.includes(v.status)) return false;
      if (ow.length && !ow.includes(v.ownerId)) return false;
      return true;
    }),
    [vendors, q, cat, tr, st, ow],
  );

  const columns: Column<Vendor>[] = [
    { key: "name", header: "Vendor", cell: (v) => <span className="text-[13px] font-medium text-primary">{v.name}</span> },
    { key: "category", header: "Category", hideable: true, cell: (v) => <span className="text-[13px] text-secondary">{v.category}</span> },
    { key: "tier", header: "Tier", cell: (v) => <Badge tone={vendorTierMeta(v.tier).badge}>{vendorTierMeta(v.tier).label}</Badge> },
    { key: "spend", header: "Monthly spend", align: "right", hideable: true, cell: (v) => <span className="tnum text-[13px]">{currency(v.monthlySpend)}</span> },
    { key: "renewal", header: "Renewal", hideable: true, cell: (v) => <Renewal end={v.contractEnd} /> },
    { key: "owner", header: "Owner", hideable: true, cell: (v) => <PersonInline person={peopleMap.get(v.ownerId)} /> },
    { key: "questionnaire", header: "Questionnaire", align: "right", cell: (v) => <span className="tnum text-[13px]">{v.questionnaireCompletion}%</span> },
  ];

  const active = cat.length + tr.length + st.length + ow.length > 0 || state.q !== "";

  return (
    <div>
      <PageHeader title="Vendors" description={`${vendors.length} third-party vendors under management`}
        actions={<Link to="/app/vendors/new" state={{ backgroundLocation: location }} className={buttonStyles("primary", "md")}><Plus className="size-4" /> New vendor</Link>}>
        <div className="pb-3">
          <FilterBar search={state.q} onSearch={(v) => patch({ q: v })} searchPlaceholder="Search vendors…" active={active} onClear={() => patch({ q: "", category: "", tier: "", status: "", owner: "" })}
            right={<Tabs variant="segmented" value={state.view} onChange={(v) => patch({ view: v })} items={[{ value: "grid", label: "Grid", icon: <LayoutGrid className="size-3.5" /> }, { value: "table", label: "Table", icon: <Table2 className="size-3.5" /> }]} />}>
            <FilterSelect label="Category" options={categories.map((c) => ({ value: c, label: c }))} selected={cat} onChange={(v) => patch({ category: v.join(",") })} />
            <FilterSelect label="Tier" options={TIERS.map((t) => ({ value: t, label: vendorTierMeta(t).label }))} selected={tr} onChange={(v) => patch({ tier: v.join(",") })} />
            <FilterSelect label="Status" options={STATUSES.map((s) => ({ value: s, label: s.replace("_", " ") }))} selected={st} onChange={(v) => patch({ status: v.join(",") })} />
            <FilterSelect label="Owner" options={people.map((p) => ({ value: p.id, label: p.name }))} selected={ow} onChange={(v) => patch({ owner: v.join(",") })} />
          </FilterBar>
        </div>
      </PageHeader>

      <div className="p-4 sm:p-6">
        {filtered.length === 0 ? (
          <EmptyState icon={Building2} title="No vendors match these filters" description="Try widening the category or tier filters." />
        ) : state.view === "table" ? (
          <DataTable ariaLabel="Vendors" rows={filtered} columns={columns} rowId={(v) => v.id} onRowClick={(v) => navigate(`/app/vendors/${v.id}`)} columnMenu />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((v) => (
              <Link key={v.id} to={`/app/vendors/${v.id}`}>
                <Card padded className="h-full transition-colors hover:border-strong">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[15px] font-semibold text-primary">{v.name}</p>
                      <p className="text-[12px] text-tertiary">{v.category}</p>
                    </div>
                    <Badge tone={vendorTierMeta(v.tier).badge}>{vendorTierMeta(v.tier).label}</Badge>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[13px]">
                    <span className="tnum font-medium text-primary">{currency(v.monthlySpend)}<span className="text-[11px] font-normal text-tertiary">/mo</span></span>
                    <Renewal end={v.contractEnd} />
                  </div>
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-between text-[12px]"><span className="text-secondary">Questionnaire</span><span className="tnum text-tertiary">{v.questionnaireCompletion}%</span></div>
                    <Progress value={v.questionnaireCompletion} tone={v.questionnaireCompletion >= 80 ? "success" : "info"} aria-label="Questionnaire completion" />
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 border-t border-subtle pt-3 text-[12px] text-secondary">
                    <Avatar name={peopleMap.get(v.ownerId)?.name ?? "?"} size="xs" decorative /> {peopleMap.get(v.ownerId)?.name}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
