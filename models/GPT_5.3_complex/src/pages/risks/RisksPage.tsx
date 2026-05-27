import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DataTable, EmptyState, FilterBar, SavedViewsTabs, Select, Tabs, Button } from "../../components/ui";
import { HeatMapGrid } from "../../components/charts";
import { SeverityBadge, StatusBadge } from "../../components/grc";
import { useDebouncedValue, useUrlState } from "../../hooks";
import { useEntitiesStore, useUiStore } from "../../stores";
import { RiskDrawer } from "./RiskDrawer";
import { RiskNewWizardModal } from "./RiskNewWizardModal";

export function RisksPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [url, setUrl] = useUrlState({ q: "", status: "", owner: "", min: 1, max: 25, view: "table", drawer: "" });
  const risksMap = useEntitiesStore((state) => state.risks);
  const people = useEntitiesStore((state) => state.people);
  const query = useDebouncedValue(String(url.q || ""), 150);
  const savedViewsRaw = useUiStore((state) => state.savedViews);
  const risks = useMemo(() => Object.values(risksMap), [risksMap]);
  const savedViews = useMemo(() => savedViewsRaw.filter((view) => view.page === "risks"), [savedViewsRaw]);
  const addSavedView = useUiStore((state) => state.addSavedView);

  const filtered = useMemo(
    () =>
      risks.filter((risk) => {
        const matchQ = `${risk.code} ${risk.title}`.toLowerCase().includes(query.toLowerCase());
        const matchStatus = !url.status || risk.status === url.status;
        const matchOwner = !url.owner || risk.ownerId === url.owner;
        const matchScore = risk.residualScore >= Number(url.min) && risk.residualScore <= Number(url.max);
        return matchQ && matchStatus && matchOwner && matchScore;
      }),
    [query, risks, url.max, url.min, url.owner, url.status]
  );
  const columns = [
    { key: "id", label: "ID", sortable: true, sortValue: (row: (typeof filtered)[number]) => row.id, render: (row: (typeof filtered)[number]) => row.id },
    {
      key: "title",
      label: "Title",
      sortable: true,
      sortValue: (row: (typeof filtered)[number]) => row.title,
      render: (row: (typeof filtered)[number]) => (
        <button type="button" className="text-left hover:underline" onClick={() => setUrl({ drawer: `risk:${row.id}` })}>
          {row.title}
        </button>
      )
    },
    { key: "owner", label: "Owner", render: (row: (typeof filtered)[number]) => people[row.ownerId]?.name ?? "Unknown" },
    { key: "likelihood", label: "Likelihood", render: (row: (typeof filtered)[number]) => row.likelihood },
    { key: "impact", label: "Impact", render: (row: (typeof filtered)[number]) => row.impact },
    { key: "inherent", label: "Inherent", render: (row: (typeof filtered)[number]) => row.inherentScore },
    { key: "residual", label: "Residual", render: (row: (typeof filtered)[number]) => <SeverityBadge score={row.residualScore} /> },
    { key: "treatment", label: "Treatment", render: (row: (typeof filtered)[number]) => row.treatment },
    { key: "status", label: "Status", render: (row: (typeof filtered)[number]) => <StatusBadge status={row.status} /> },
    { key: "next", label: "Next review", render: (row: (typeof filtered)[number]) => new Date(row.nextReviewAt).toLocaleDateString() }
  ];
  const heat = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => 0));
  filtered.forEach((risk) => {
    const y = Math.max(0, Math.min(4, risk.likelihood - 1));
    const x = Math.max(0, Math.min(4, risk.impact - 1));
    heat[y]![x] = (heat[y]![x] ?? 0) + 1;
  });
  const drawerId = String(url.drawer || "").startsWith("risk:") ? String(url.drawer).replace("risk:", "") : null;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Risks</h1>
        <Button onClick={() => navigate("/app/risks/new")}>New risk</Button>
      </div>
      <FilterBar
        search={String(url.q || "")}
        onSearch={(value) => setUrl({ q: value })}
        filters={
          <>
            <Select value={String(url.status || "")} onChange={(event) => setUrl({ status: event.target.value })}>
              <option value="">All statuses</option>
              <option value="identified">Identified</option>
              <option value="assessed">Assessed</option>
              <option value="mitigating">Mitigating</option>
              <option value="accepted">Accepted</option>
              <option value="closed">Closed</option>
            </Select>
            <Select value={String(url.owner || "")} onChange={(event) => setUrl({ owner: event.target.value })}>
              <option value="">All owners</option>
              {Object.values(people).map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </Select>
            <Select value={String(url.min)} onChange={(event) => setUrl({ min: Number(event.target.value) })}>
              {[1, 5, 10, 15].map((value) => (
                <option key={value} value={value}>Min {value}</option>
              ))}
            </Select>
          </>
        }
        actions={<Tabs value={String(url.view)} onChange={(view) => setUrl({ view })} tabs={[{ key: "table", label: "Table" }, { key: "heat", label: "Heat map" }]} />}
      />
      <SavedViewsTabs
        active="all"
        items={[{ id: "all", name: "All" }, ...savedViews.map((view) => ({ id: view.id, name: view.name }))]}
        onChange={(id) => {
          const found = savedViews.find((view) => view.id === id);
          if (found) setUrl(found.filters);
        }}
        onSaveCurrent={() => addSavedView({ id: `SV-R-${Date.now()}`, page: "risks", name: `Risk view ${savedViews.length + 1}`, filters: { q: String(url.q || ""), status: String(url.status || "") } })}
      />
      {filtered.length === 0 ? (
        <EmptyState title="No risks match this filter" body="Adjust severity range or clear owner filter." />
      ) : String(url.view) === "table" ? (
        <DataTable rows={filtered} columns={columns} selected={[]} onSelectedChange={() => undefined} />
      ) : (
        <HeatMapGrid
          values={heat}
          onCellClick={(impact, likelihood) => {
            const next = risks.filter((risk) => risk.impact === impact && risk.likelihood === likelihood);
            if (next.length === 0) return;
            setUrl({ view: "table", q: next[0]?.code ?? "" });
          }}
        />
      )}
      <RiskDrawer riskId={drawerId} onClose={() => setUrl({ drawer: "" })} />
      {location.pathname.endsWith("/new") ? <RiskNewWizardModal /> : null}
    </div>
  );
}
