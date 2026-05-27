import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/composites/DataTable";
import { FilterBar } from "@/components/composites/FilterBar";
import { SavedViewsTabs } from "@/components/composites/SavedViewsTabs";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Tabs } from "@/components/ui/Tabs";
import { useUrlState } from "@/hooks/use-url-state";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";
import { useUiStore } from "@/stores/ui-store";

export default function RisksPage() {
  const risks = Object.values(useEntitiesStore((state) => state.risks));
  const savedViews = useUiStore((state) => state.savedViews.filter((view) => view.page === "risks"));
  const saveView = useUiStore((state) => state.saveView);
  const [activeView, setActiveView] = useState(savedViews[0]?.id ?? "");
  const [, setSearchParams] = useSearchParams();
  const [urlState, setUrlState] = useUrlState({ search: "", status: "", view: "table" });
  const filtered = risks.filter((item) => item.title.toLowerCase().includes(urlState.search.toLowerCase())).filter((item) => (urlState.status ? item.status === urlState.status : true));
  const heat = useMemo(() => Array.from({ length: 5 }, (_, y) => Array.from({ length: 5 }, (_, x) => filtered.filter((risk) => risk.impact === y + 1 && risk.likelihood === x + 1).length)), [filtered]);
  const columns: DataColumn<(typeof risks)[number]>[] = [
    { key: "id", label: "ID", render: (item) => <span className="mono">{item.id}</span> },
    { key: "title", label: "Title", render: (item) => item.title },
    { key: "owner", label: "Owner", render: (item) => item.ownerId },
    { key: "likelihood", label: "Likelihood", render: (item) => item.likelihood },
    { key: "impact", label: "Impact", render: (item) => item.impact },
    { key: "inherent", label: "Inherent", render: (item) => item.inherentScore },
    { key: "residual", label: "Residual", render: (item) => item.residualScore },
    { key: "status", label: "Status", render: (item) => <Badge value={item.status} /> },
  ];

  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader title="Risks" actions={<Button>New risk</Button>} />
      <SavedViewsTabs value={activeView} onChange={setActiveView} views={savedViews} onSave={() => saveView({ id: `risk-${Date.now()}`, label: "Saved view", page: "risks", query: urlState })} />
      <FilterBar>
        <Input placeholder="Search risks" value={urlState.search} onChange={(event) => setUrlState({ search: event.target.value })} />
        <Select options={[{ label: "All statuses", value: "" }, { label: "Mitigating", value: "mitigating" }, { label: "Accepted", value: "accepted" }, { label: "Closed", value: "closed" }]} value={urlState.status} onChange={(event) => setUrlState({ status: event.target.value })} />
        <Tabs value={urlState.view} onChange={(value) => setUrlState({ view: value })} items={[{ label: "Table", value: "table" }, { label: "Heat map", value: "heat" }]} />
      </FilterBar>
      {filtered.length === 0 ? <EmptyState icon={AlertTriangle} title="No risks match this filter set" body="Broaden the current filters to restore the register." /> : null}
      {filtered.length > 0 && urlState.view === "table" ? <DataTable items={filtered} columns={columns} rowKey={(item) => item.id} onRowClick={(item) => setSearchParams({ drawer: `risk:${item.id}` })} /> : null}
      {filtered.length > 0 && urlState.view === "heat" ? (
        <div className="grid grid-cols-5 gap-2">
          {heat.flatMap((row, rowIndex) => row.map((value, columnIndex) => (
            <button key={`${rowIndex}-${columnIndex}`} type="button" onClick={() => setUrlState({ view: "table" })} className="surface rounded-[var(--radius-card)] p-4 text-center">
              <div className="text-xs text-[var(--text-tertiary)]">{columnIndex + 1} × {rowIndex + 1}</div>
              <div className="text-2xl font-semibold nums">{value}</div>
            </button>
          )))}
        </div>
      ) : null}
    </div>
  );
}
