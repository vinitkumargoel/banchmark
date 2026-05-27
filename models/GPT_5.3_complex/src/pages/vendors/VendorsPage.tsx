import { formatDistanceToNowStrict } from "date-fns";
import { useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, Button, DataTable, EmptyState, FilterBar, Select, Tabs, Card } from "../../components/ui";
import { useUrlState } from "../../hooks";
import { useEntitiesStore } from "../../stores";
import { VendorNewModal } from "./VendorNewModal";

export function VendorsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [url, setUrl] = useUrlState({ category: "", tier: "", owner: "", view: "grid" });
  const vendorsMap = useEntitiesStore((state) => state.vendors);
  const people = useEntitiesStore((state) => state.people);
  const vendors = useMemo(() => Object.values(vendorsMap), [vendorsMap]);
  const filtered = useMemo(
    () =>
      vendors.filter((vendor) => {
        const category = String(url.category || "");
        const tier = String(url.tier || "");
        const owner = String(url.owner || "");
        const categoryMatch = !category || vendor.category === category;
        const tierMatch = !tier || vendor.tier === tier;
        const ownerMatch = !owner || vendor.ownerId === owner;
        return categoryMatch && tierMatch && ownerMatch;
      }),
    [url.category, url.owner, url.tier, vendors]
  );
  const categories = Array.from(new Set(vendors.map((vendor) => vendor.category)));
  const columns = [
    { key: "name", label: "Name", render: (row: (typeof filtered)[number]) => <Link to={`/app/vendors/${row.id}`}>{row.name}</Link> },
    { key: "category", label: "Category", render: (row: (typeof filtered)[number]) => row.category },
    { key: "tier", label: "Tier", render: (row: (typeof filtered)[number]) => <Badge>{row.tier}</Badge> },
    { key: "spend", label: "Monthly spend", render: (row: (typeof filtered)[number]) => `$${row.monthlySpend.toLocaleString()}` },
    {
      key: "renewal",
      label: "Contract renewal",
      render: (row: (typeof filtered)[number]) => {
        const days = formatDistanceToNowStrict(new Date(row.contractEndAt), { unit: "day" });
        const soon = Math.abs(new Date(row.contractEndAt).getTime() - Date.now()) < 30 * 86400000;
        return <span className={soon ? "text-[var(--warning-fg)]" : ""}>Renews in {days}</span>;
      }
    },
    { key: "owner", label: "Owner", render: (row: (typeof filtered)[number]) => people[row.ownerId]?.name ?? "Unknown" },
    { key: "completion", label: "Questionnaire %", render: (row: (typeof filtered)[number]) => `${row.questionnaireCompletion}%` }
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Vendors</h1>
        <Button onClick={() => navigate("/app/vendors/new")}>New vendor</Button>
      </div>
      <FilterBar
        search=""
        onSearch={() => undefined}
        filters={
          <>
            <Select value={String(url.category)} onChange={(event) => setUrl({ category: event.target.value })}>
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </Select>
            <Select value={String(url.tier)} onChange={(event) => setUrl({ tier: event.target.value })}>
              <option value="">All tiers</option>
              {["critical", "high", "medium", "low"].map((tier) => (
                <option key={tier}>{tier}</option>
              ))}
            </Select>
          </>
        }
        actions={<Tabs value={String(url.view)} onChange={(view) => setUrl({ view })} tabs={[{ key: "grid", label: "Grid" }, { key: "table", label: "Table" }]} />}
      />
      {filtered.length === 0 ? (
        <EmptyState title="No vendors found" body="Adjust category, tier, or owner filters." />
      ) : String(url.view) === "table" ? (
        <DataTable rows={filtered} columns={columns} selected={[]} onSelectedChange={() => undefined} />
      ) : (
        <div className="grid gap-3 md:grid-cols-3">
          {filtered.map((vendor) => (
            <Link key={vendor.id} to={`/app/vendors/${vendor.id}`}>
              <Card className="space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">{vendor.name}</h2>
                  <Badge>{vendor.tier}</Badge>
                </div>
                <div className="text-sm text-[var(--text-secondary)]">{vendor.category}</div>
                <div className="text-sm tabular">${vendor.monthlySpend.toLocaleString()}</div>
                <div className="text-xs text-[var(--text-secondary)]">Questionnaire {vendor.questionnaireCompletion}%</div>
              </Card>
            </Link>
          ))}
        </div>
      )}
      {location.pathname.endsWith("/new") ? <VendorNewModal /> : null}
    </div>
  );
}
