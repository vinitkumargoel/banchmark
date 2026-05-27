import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Badge, Button, Card, Input, Select, Avatar } from "@/components/ui";
import { FilterBar, SavedViewsTabs } from "@/components/grc";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";
import { useUiStore } from "@/stores/useUiStore";
import { dataset } from "@/data";

export function VendorsPage(): JSX.Element {
  const vendors = useEntitiesStore(useShallow((state) => Object.values(state.vendors)));
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("grid");
  const views = useUiStore((state) => state.savedViews.vendors ?? []);
  const addSavedView = useUiStore((state) => state.addSavedView);
  const filtered = vendors.filter((vendor) => !query || `${vendor.name} ${vendor.category}`.toLowerCase().includes(query.toLowerCase()));

  return <PageFrame title="Vendors" actions={<Button size="sm" onClick={() => navigate("/app/vendors/new")}>New vendor</Button>}><div className="space-y-4"><FilterBar><Input data-page-search value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search vendors" className="max-w-sm" /><Select value={mode} onChange={(event) => setMode(event.target.value)}><option value="grid">Grid</option><option value="table">Table</option></Select></FilterBar><SavedViewsTabs views={views} activeId={views[0]?.id ?? "vendors-all"} onSelect={() => undefined} onSave={() => addSavedView("vendors", { id: `vendors-${Date.now()}`, label: "Saved view", page: "vendors", query: { q: query } })} />{mode === "grid" ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map((vendor) => <Link key={vendor.id} to={`/app/vendors/${vendor.id}`}><Card className="space-y-3 p-[var(--card-pad)]"><div className="flex items-center justify-between"><div className="text-lg font-semibold">{vendor.name}</div><Badge tone="neutral">{vendor.tier}</Badge></div><div className="text-sm text-[var(--text-secondary)]">{vendor.category}</div><div className="flex items-center justify-between text-sm"><div>${vendor.monthlySpend.toLocaleString()} / month</div><Avatar name={dataset.people[vendor.ownerId]?.name ?? "Owner"} /></div></Card></Link>)}</div> : <div className="space-y-2">{filtered.map((vendor) => <Card key={vendor.id} className="flex items-center justify-between p-[var(--card-pad)]"><div><div className="font-medium">{vendor.name}</div><div className="text-sm text-[var(--text-secondary)]">{vendor.category}</div></div><Badge tone="neutral">{vendor.tier}</Badge></Card>)}</div>}</div></PageFrame>;
}
