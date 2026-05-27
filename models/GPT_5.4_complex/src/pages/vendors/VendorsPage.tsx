import { Link } from "react-router-dom";
import { DataTable, type DataColumn } from "@/components/composites/DataTable";
import { FilterBar } from "@/components/composites/FilterBar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Tabs } from "@/components/ui/Tabs";
import { useUrlState } from "@/hooks/use-url-state";
import { formatMoney, formatRelative } from "@/lib/format";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

export default function VendorsPage() {
  const vendors = Object.values(useEntitiesStore((state) => state.vendors));
  const [urlState, setUrlState] = useUrlState({ search: "", tier: "", view: "grid" });
  const filtered = vendors.filter((vendor) => vendor.name.toLowerCase().includes(urlState.search.toLowerCase())).filter((vendor) => (urlState.tier ? vendor.tier === urlState.tier : true));
  const columns: DataColumn<(typeof vendors)[number]>[] = [
    { key: "name", label: "Name", render: (item) => item.name },
    { key: "category", label: "Category", render: (item) => item.category },
    { key: "tier", label: "Tier", render: (item) => <Badge value={item.tier} /> },
    { key: "spend", label: "Spend", render: (item) => formatMoney(item.monthlySpend) },
    { key: "renewal", label: "Renewal", render: (item) => formatRelative(item.contractEnd) },
    { key: "owner", label: "Owner", render: (item) => item.ownerId },
    { key: "questionnaire", label: "Questionnaire", render: (item) => `${item.questionnaireCompletion}%` },
    { key: "status", label: "Status", render: (item) => item.status },
  ];

  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader title="Vendors" />
      <FilterBar>
        <Input placeholder="Search vendors" value={urlState.search} onChange={(event) => setUrlState({ search: event.target.value })} />
        <Select options={[{ label: "All tiers", value: "" }, { label: "Critical", value: "critical" }, { label: "High", value: "high" }, { label: "Medium", value: "medium" }]} value={urlState.tier} onChange={(event) => setUrlState({ tier: event.target.value })} />
        <Tabs value={urlState.view} onChange={(value) => setUrlState({ view: value })} items={[{ label: "Grid", value: "grid" }, { label: "Table", value: "table" }]} />
      </FilterBar>
      {urlState.view === "table" ? (
        <DataTable items={filtered} columns={columns} rowKey={(item) => item.id} onRowClick={(item) => void item} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((vendor) => (
            <Link key={vendor.id} to={`/app/vendors/${vendor.id}`}>
              <Card className="grid gap-3 hover:bg-[var(--bg-surface-2)]">
                <div className="flex items-center justify-between">
                  <div className="text-lg font-semibold">{vendor.name}</div>
                  <Badge value={vendor.tier} />
                </div>
                <div className="text-sm text-[var(--text-secondary)]">{vendor.category}</div>
                <div className="flex items-center justify-between text-sm">
                  <span>{formatMoney(vendor.monthlySpend)}</span>
                  <span className="text-[var(--text-secondary)]">Renews {formatRelative(vendor.contractEnd)}</span>
                </div>
                <div className="text-sm text-[var(--text-secondary)]">Questionnaire {vendor.questionnaireCompletion}% complete</div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
