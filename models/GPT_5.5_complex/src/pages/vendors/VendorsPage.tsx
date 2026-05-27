import { Link, useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { daysUntil } from "../../data/helpers";
import { PersonName } from "../../components/grc/PersonName";
import { TierBadge } from "../../components/grc/StatusPills";
import { Button, Card, DataTable, Dialog, FilterBar, Progress, type Column } from "../../components/ui";
import { DevErrorButton } from "../../components/layout/DevErrorButton";
import { useUrlState } from "../../hooks/useUrlState";
import { useEntitiesStore } from "../../stores/entities";
import type { Vendor } from "../../types/domain";

export default function VendorsPage() {
  const [url, setUrl] = useUrlState("grid");
  const vendors = useEntitiesStore(useShallow((state) => Object.values(state.vendors).filter((vendor) => !url.filters.tier || vendor.tier === url.filters.tier)));
  const navigate = useNavigate();
  const columns: Column<Vendor>[] = [
    { id: "name", header: "Name", render: (vendor) => <Link to={`/app/vendors/${vendor.id}`}>{vendor.name}</Link>, sortValue: (vendor) => vendor.name },
    { id: "tier", header: "Tier", render: (vendor) => <TierBadge tier={vendor.tier} />, sortValue: (vendor) => vendor.tier },
    { id: "spend", header: "Spend", render: (vendor) => `$${vendor.monthlySpend.toLocaleString()}`, sortValue: (vendor) => vendor.monthlySpend },
    { id: "renewal", header: "Renewal", render: (vendor) => renewal(vendor.renewalDate), sortValue: (vendor) => vendor.renewalDate },
    { id: "owner", header: "Owner", render: (vendor) => <PersonName id={vendor.ownerId} />, sortValue: (vendor) => vendor.ownerId },
  ];
  return (
    <div className="page">
      <DevErrorButton />
      <div className="flex items-center justify-between"><h1 className="page-title">Vendors</h1><Button variant="primary" onClick={() => navigate("/app/vendors/new")}>New vendor</Button></div>
      <FilterBar search={url.q} onSearch={(value) => setUrl({ q: value })} filters={[{ key: "tier", label: "Tier", value: url.filters.tier ?? "", options: ["critical", "high", "medium", "low"].map((value) => ({ value, label: value })) }]} onFilter={(key, value) => setUrl({ filters: { [key]: value } })} />
      <div className="flex gap-2"><Button size="sm" variant={url.view === "grid" ? "primary" : "secondary"} onClick={() => setUrl({ view: "grid" })}>Grid</Button><Button size="sm" variant={url.view === "table" ? "primary" : "secondary"} onClick={() => setUrl({ view: "table" })}>Table</Button></div>
      {url.view === "table" ? <DataTable rows={vendors} columns={columns} getId={(vendor) => vendor.id} sort={url.sort} onSort={(sort) => setUrl({ sort })} /> : <div className="grid gap-3 md:grid-cols-3">{vendors.map((vendor) => <Link key={vendor.id} to={`/app/vendors/${vendor.id}`}><Card className="grid gap-3"><div className="flex justify-between"><h2 className="font-semibold">{vendor.name}</h2><TierBadge tier={vendor.tier} /></div><p className="text-sm text-[var(--text-secondary)]">{vendor.category}</p><div className="tabular">${vendor.monthlySpend.toLocaleString()} / mo</div><div className={daysUntil(vendor.renewalDate) <= 30 ? "text-[var(--warning-fg)]" : "text-[var(--text-secondary)]"}>{renewal(vendor.renewalDate)}</div><PersonName id={vendor.ownerId} /><Progress value={vendor.questionnaireCompletion} label={`${vendor.questionnaireCompletion}% questionnaire`} /></Card></Link>)}</div>}
      <Dialog open={location.pathname.endsWith("/new")} title="New vendor" onClose={() => navigate("/app/vendors")}><p className="text-sm text-[var(--text-secondary)]">Vendor intake captures category, tier, owner, spend, questionnaire, and contract dates.</p><Button className="mt-3" onClick={() => navigate("/app/vendors")}>Create vendor</Button></Dialog>
    </div>
  );
}

function renewal(value: string): string {
  const days = daysUntil(value);
  return days >= 0 ? `Renews in ${days} days` : `Renewed ${Math.abs(days)} days ago`;
}
