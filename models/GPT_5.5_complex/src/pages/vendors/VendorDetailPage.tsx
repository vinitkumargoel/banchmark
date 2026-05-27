import { useParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { PersonName } from "../../components/grc/PersonName";
import { TierBadge } from "../../components/grc/StatusPills";
import { Button, Card, Progress, Tabs } from "../../components/ui";
import { useEntitiesStore } from "../../stores/entities";
import { useState } from "react";

export default function VendorDetailPage() {
  const { id } = useParams();
  const [tab, setTab] = useState("profile");
  const vendor = useEntitiesStore((state) => id ? state.vendors[id] : undefined);
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks).slice(0, 4)));
  if (!vendor) return <Card>Vendor not found.</Card>;
  return (
    <div className="page">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="page-title">{vendor.name}</h1><p className="text-sm text-[var(--text-secondary)]">{vendor.category}</p></div><div className="flex gap-2"><TierBadge tier={vendor.tier} /><PersonName id={vendor.ownerId} /><Button>Send questionnaire</Button></div></div>
      <Tabs value={tab} onChange={setTab} tabs={["profile", "questionnaire", "contracts", "risks", "activity"].map((value) => ({ value, label: value[0]?.toUpperCase() + value.slice(1) }))} />
      {tab === "profile" ? <Card><p>{vendor.services}</p><p>Data processed: {vendor.dataProcessed}</p><p>Residency: {vendor.residency}</p><p>Contact: {vendor.contact}</p></Card> : null}
      {tab === "questionnaire" ? <div className="grid gap-2">{vendor.questionnaire.map((category) => <details key={category.id} className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"><summary className="font-medium">{category.name}</summary><Progress value={category.completion} /><ul className="mt-2 list-disc pl-4 text-sm">{category.responses.map((response) => <li key={response}>{response}</li>)}</ul></details>)}</div> : null}
      {tab === "contracts" ? <Card>{vendor.contracts.map((contract) => <div key={contract.id} className="border-b border-[var(--border-subtle)] py-2">{contract.status} · ${contract.value.toLocaleString()} · {new Date(contract.end).toLocaleDateString()}</div>)}</Card> : null}
      {tab === "risks" ? <Card>{risks.map((risk) => <div key={risk.id}>{risk.title}</div>)}</Card> : null}
      {tab === "activity" ? <Card>{vendor.activity.map((event) => <div key={event.id}>{event.action}</div>)}</Card> : null}
    </div>
  );
}
