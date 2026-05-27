import { useParams } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";
import { useState } from "react";

export default function VendorDetailPage() {
  const { id = "" } = useParams();
  const vendor = useEntitiesStore((state) => state.vendors[id]);
  const risks = useEntitiesStore((state) => state.risks);
  const [tab, setTab] = useState("profile");
  if (!vendor) return null;
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title={vendor.name} actions={<Button>Send questionnaire</Button>} />
      <div className="flex items-center gap-2"><Badge value={vendor.tier} /><span className="text-sm text-[var(--text-secondary)]">{vendor.dataResidency}</span></div>
      <Tabs value={tab} onChange={setTab} items={[{ label: "Profile", value: "profile" }, { label: "Questionnaire", value: "questionnaire" }, { label: "Contracts", value: "contracts" }, { label: "Risks", value: "risks" }, { label: "Activity", value: "activity" }]} />
      {tab === "profile" ? <Card className="grid gap-3"><div>{vendor.services.join(", ")}</div><div className="text-sm text-[var(--text-secondary)]">{vendor.dataProcessed}</div>{vendor.contacts.map((contact) => <div key={contact}>{contact}</div>)}</Card> : null}
      {tab === "questionnaire" ? <div className="grid gap-3">{vendor.questions.map((category) => <Card key={category.id}><div className="mb-2 font-medium">{category.title}</div>{category.questions.map((question) => <div key={question.question} className="mb-2 text-sm text-[var(--text-secondary)]">{question.question}: {question.response}</div>)}</Card>)}</div> : null}
      {tab === "contracts" ? <div className="grid gap-3">{vendor.contracts.map((contract) => <Card key={contract.id}>{contract.title} · {contract.startDate.slice(0, 10)} → {contract.endDate.slice(0, 10)}</Card>)}</div> : null}
      {tab === "risks" ? <div className="grid gap-3">{vendor.linkedRiskIds.map((riskId) => <Card key={riskId}>{risks[riskId]?.title}</Card>)}</div> : null}
      {tab === "activity" ? <div className="grid gap-3">{vendor.activity.map((item) => <Card key={item.id}>{item.action}</Card>)}</div> : null}
    </div>
  );
}
