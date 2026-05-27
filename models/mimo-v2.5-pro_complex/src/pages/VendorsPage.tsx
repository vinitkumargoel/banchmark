import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Building2, Plus, List, LayoutGrid } from "lucide-react";
import { useVendors, usePeople } from "../stores/entities-store";
import { DataTable, type Column } from "../components/ui/DataTable";
import { FilterBar } from "../components/ui/FilterBar";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Progress } from "../components/ui/Progress";
import { EmptyState } from "../components/ui/EmptyState";
import type { Vendor, VendorTier } from "../types";
import { differenceInDays } from "date-fns";

const tierColors: Record<VendorTier, "danger" | "warning" | "info" | "default"> = { critical: "danger", high: "warning", medium: "info", low: "default" };

export default function VendorsPage() {
  const vendorsRecord = useVendors();
  const peopleRecord = usePeople();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const viewMode = searchParams.get("view") ?? "table";

  const vendors = useMemo(() => Object.values(vendorsRecord), [vendorsRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const filteredVendors = useMemo(() => {
    if (!search) return vendors;
    const q = search.toLowerCase();
    return vendors.filter((v) => v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q));
  }, [vendors, search]);

  const getRenewalTag = (vendor: Vendor) => {
    const days = differenceInDays(new Date(vendor.contractEnd), new Date());
    if (days <= 0) return { text: "Expired", variant: "danger" as const };
    if (days <= 30) return { text: `Renews in ${days} days`, variant: "warning" as const };
    return { text: `Renews in ${days} days`, variant: "default" as const };
  };

  const columns: Column<Vendor>[] = [
    { id: "name", header: "Name", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={row.name} size="sm" /><div><p className="text-sm font-medium text-[var(--text-primary)]">{row.name}</p><p className="text-xs text-[var(--text-tertiary)]">{row.category}</p></div></div> },
    { id: "tier", header: "Tier", accessor: (row) => <Badge variant={tierColors[row.tier]}>{row.tier}</Badge>, width: "80px" },
    { id: "spend", header: "Monthly Spend", accessor: (row) => <span className="tabular-nums text-sm text-[var(--text-primary)]">${row.monthlySpend.toLocaleString()}</span>, width: "120px" },
    { id: "renewal", header: "Contract Renewal", accessor: (row) => { const tag = getRenewalTag(row); return <Badge variant={tag.variant}>{tag.text}</Badge>; }, width: "140px" },
    { id: "owner", header: "Owner", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={personMap[row.ownerId] ?? "Unknown"} size="sm" /><span className="text-xs text-[var(--text-secondary)]">{personMap[row.ownerId] ?? "Unknown"}</span></div>, width: "140px" },
    { id: "questionnaire", header: "Questionnaire", accessor: (row) => <div className="flex items-center gap-2"><Progress value={row.questionnaireCompletion} className="w-16" /><span className="text-xs tabular-nums text-[var(--text-secondary)]">{row.questionnaireCompletion}%</span></div>, width: "120px" },
  ];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-xl font-semibold text-[var(--text-primary)]">Vendors</h1><Button icon={<Plus className="w-4 h-4" />}>New vendor</Button></div>
      <FilterBar searchValue={search} onSearchChange={(v) => setSearchParams((prev) => { const n = new URLSearchParams(prev); if (v) n.set("search", v); else n.delete("search"); return n; }, { replace: true })} searchPlaceholder="Search vendors…">
        <div className="flex items-center gap-1 ml-auto">
          <button onClick={() => setSearchParams((p) => { const n = new URLSearchParams(p); n.set("view", "table"); return n; }, { replace: true })} className={`p-1.5 rounded ${viewMode === "table" ? "bg-[var(--bg-surface-2)]" : "text-[var(--text-tertiary)]"}`}><List className="w-4 h-4" /></button>
          <button onClick={() => setSearchParams((p) => { const n = new URLSearchParams(p); n.set("view", "grid"); return n; }, { replace: true })} className={`p-1.5 rounded ${viewMode === "grid" ? "bg-[var(--bg-surface-2)]" : "text-[var(--text-tertiary)]"}`}><LayoutGrid className="w-4 h-4" /></button>
        </div>
      </FilterBar>
      {viewMode === "table" ? (
        <DataTable columns={columns} data={filteredVendors} getRowId={(row) => row.id} emptyState={<EmptyState icon={Building2} title="No vendors found" description="Try adjusting your filters." />} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVendors.map((vendor) => {
            const tag = getRenewalTag(vendor);
            return (
              <Card key={vendor.id} className="hover:border-[var(--border)] transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-3"><div className="flex items-center gap-2"><Avatar name={vendor.name} size="md" /><div><p className="text-sm font-semibold text-[var(--text-primary)]">{vendor.name}</p><p className="text-xs text-[var(--text-tertiary)]">{vendor.category}</p></div></div><Badge variant={tierColors[vendor.tier]}>{vendor.tier}</Badge></div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs"><span className="text-[var(--text-tertiary)]">Monthly spend</span><span className="font-medium tabular-nums text-[var(--text-primary)]">${vendor.monthlySpend.toLocaleString()}</span></div>
                  <div className="flex justify-between text-xs"><span className="text-[var(--text-tertiary)]">Contract</span><Badge variant={tag.variant}>{tag.text}</Badge></div>
                  <div><div className="flex justify-between text-xs mb-1"><span className="text-[var(--text-tertiary)]">Questionnaire</span><span className="tabular-nums">{vendor.questionnaireCompletion}%</span></div><Progress value={vendor.questionnaireCompletion} /></div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
