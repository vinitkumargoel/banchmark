import { useState } from "react";
import { useParams } from "react-router-dom";
import { Badge, Button, Card, Tabs } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";
import { dataset } from "@/data";

export function VendorDetailPage(): JSX.Element {
  const { id = "" } = useParams();
  const vendor = useEntitiesStore((state) => state.vendors[id]);
  const [tab, setTab] = useState("profile");
  if (!vendor) return <PageFrame title="Vendor"><div>Not found</div></PageFrame>;
  return <PageFrame title={vendor.name} actions={<Button size="sm">Send questionnaire</Button>}><div className="space-y-4"><Tabs tabs={[{ id: "profile", label: "Profile" }, { id: "questionnaire", label: "Questionnaire" }, { id: "contracts", label: "Contracts" }, { id: "risks", label: "Risks" }, { id: "activity", label: "Activity" }]} activeId={tab} onChange={setTab} />{tab === "profile" ? <Card className="grid gap-3 p-[var(--card-pad)] md:grid-cols-2"><div><div className="text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Services</div><div className="mt-1 text-sm">{vendor.services.join(", ")}</div></div><div><div className="text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Data residency</div><div className="mt-1 text-sm">{vendor.dataResidency}</div></div></Card> : tab === "questionnaire" ? <div className="space-y-2">{vendor.questionnaire.map((item) => <Card key={item.id} className="p-[var(--card-pad)]"><div className="flex items-center justify-between"><div><div className="font-medium">{item.prompt}</div><div className="text-sm text-[var(--text-secondary)]">{item.response}</div></div><Badge tone={item.severity === "high" ? "danger" : item.severity === "medium" ? "warning" : "success"}>{item.severity}</Badge></div></Card>)}</div> : tab === "contracts" ? <Card className="p-[var(--card-pad)]">Contract renewal {new Date(vendor.contractEndAt).toLocaleDateString()}</Card> : tab === "risks" ? <div className="space-y-2">{vendor.risks.map((riskId) => <Card key={riskId} className="p-[var(--card-pad)]">{dataset.risks[riskId]?.title}</Card>)}</div> : <div className="space-y-2">{vendor.activity.map((event) => <Card key={event.id} className="p-[var(--card-pad)]">{event.action}</Card>)}</div>}</div></PageFrame>;
}
