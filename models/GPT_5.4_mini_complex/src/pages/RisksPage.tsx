import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Avatar, Button, Card, Drawer, Input, Select } from "@/components/ui";
import { FilterBar, SavedViewsTabs, DataTable, RiskStatusBadge } from "@/components/grc";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore, selectRiskById } from "@/stores/useEntitiesStore";
import { useUiStore } from "@/stores/useUiStore";
import { useUrlState } from "@/hooks/useUrlState";
import { dataset } from "@/data";

const severityBands = ["1-2", "3-4", "5"] as const;

export function RisksPage(): JSX.Element {
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks)));
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, setState] = useUrlState({ q: "", view: "table", status: "", owner: "", framework: "", severity: "" });
  const control = useEntitiesStore(selectRiskById(searchParams.get("drawer")?.split(":")[1] ?? ""));
  const views = useUiStore((store) => store.savedViews.risks ?? []);
  const addSavedView = useUiStore((store) => store.addSavedView);
  const navigate = useNavigate();

  const filtered = useMemo(() => risks.filter((risk) => {
    const query = state.q.toLowerCase();
    const matchesQuery = !query || `${risk.id} ${risk.title}`.toLowerCase().includes(query);
    const matchesStatus = !state.status || risk.status === state.status;
    const matchesOwner = !state.owner || risk.ownerId === state.owner;
    const matchesFramework = !state.framework || risk.frameworkKey === state.framework;
    const matchesSeverity = !state.severity || `${risk.likelihood}-${risk.impact}` === state.severity;
    return matchesQuery && matchesStatus && matchesOwner && matchesFramework && matchesSeverity;
  }), [risks, state]);

  const columns = [
    { id: "id", header: "ID", accessor: (row: typeof risks[number]) => <span className="font-mono text-xs">{row.id}</span> },
    { id: "title", header: "Title", accessor: (row: typeof risks[number]) => <div><div className="font-medium">{row.title}</div><div className="text-xs text-[var(--text-secondary)]">{row.summary}</div></div> },
    { id: "owner", header: "Owner", accessor: (row: typeof risks[number]) => <div className="flex items-center gap-2"><Avatar name={dataset.people[row.ownerId]?.name ?? "Owner"} /><span>{dataset.people[row.ownerId]?.name}</span></div> },
    { id: "likelihood", header: "Likelihood", accessor: (row: typeof risks[number]) => row.likelihood },
    { id: "impact", header: "Impact", accessor: (row: typeof risks[number]) => row.impact },
    { id: "score", header: "Inherent score", accessor: (row: typeof risks[number]) => row.inherentScore },
    { id: "residual", header: "Residual score", accessor: (row: typeof risks[number]) => row.residualScore },
    { id: "treatment", header: "Treatment", accessor: (row: typeof risks[number]) => row.treatment },
    { id: "status", header: "Status", accessor: (row: typeof risks[number]) => <RiskStatusBadge status={row.status} /> },
    { id: "review", header: "Next review", accessor: (row: typeof risks[number]) => new Date(row.nextReviewAt).toLocaleDateString() },
  ];

  return <PageFrame title="Risks" actions={<Button size="sm" onClick={() => navigate("/app/risks/new")}>New risk</Button>}><div className="space-y-4"><FilterBar><Input data-page-search placeholder="Search risks" value={state.q} onChange={(event) => setState({ q: event.target.value })} className="max-w-sm" /><Select value={state.status} onChange={(event) => setState({ status: event.target.value })}><option value="">All statuses</option>{["identified", "assessed", "mitigating", "accepted", "closed"].map((item) => <option key={item} value={item}>{item}</option>)}</Select><Select value={state.framework} onChange={(event) => setState({ framework: event.target.value })}><option value="">All frameworks</option>{Object.entries(dataset.frameworks).map(([key, framework]) => <option key={key} value={key}>{framework.name}</option>)}</Select><Select value={state.severity} onChange={(event) => setState({ severity: event.target.value })}><option value="">All severities</option>{severityBands.map((band) => <option key={band} value={band}>{band}</option>)}</Select><Select value={state.view} onChange={(event) => setState({ view: event.target.value })}><option value="table">Table</option><option value="heatmap">Heat map</option></Select></FilterBar><SavedViewsTabs views={views} activeId={views[0]?.id ?? "all"} onSelect={(id) => { const view = views.find((item) => item.id === id); if (view) setState(view.query as Record<string, string>); }} onSave={() => addSavedView("risks", { id: `risks-${Date.now()}`, label: "Saved view", page: "risks", query: { q: state.q, status: state.status, owner: state.owner, framework: state.framework, severity: state.severity, view: state.view } })} />{state.view === "table" ? <DataTable rows={filtered} columns={columns} onRowClick={(row) => setSearchParams({ drawer: `risk:${row.id}` })} /> : <div className="grid gap-2 md:grid-cols-5">{Array.from({ length: 25 }, (_, index) => <Card key={index} className="p-3 text-center text-sm">{index + 1}</Card>)}</div>}<Drawer open={Boolean(control)} onOpenChange={(open) => { if (!open) setSearchParams({}); }} title={control?.title ?? "Risk detail"}>{control ? <div className="space-y-4 p-4"><div className="flex items-center gap-2"><span className="font-mono text-xs">{control.id}</span><RiskStatusBadge status={control.status} /></div><div className="text-sm text-[var(--text-secondary)]">{control.summary}</div><div className="grid gap-2 md:grid-cols-2">{control.actions.map((action) => <Card key={action.id} className="p-3 text-sm"><div className="font-medium">{action.title}</div><div className="text-xs text-[var(--text-secondary)]">{dataset.people[action.assigneeId]?.name}</div></Card>)}</div></div> : null}</Drawer></div></PageFrame>;
}
