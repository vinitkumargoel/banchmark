import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Badge, Button, Card, Progress, Tabs } from "../../components/ui";
import { useEntitiesStore } from "../../stores";

const questionnaireCategories = [
  "Security Governance",
  "Identity & Access",
  "Infrastructure",
  "Data Protection",
  "Monitoring",
  "Business Continuity",
  "Incident Response",
  "Application Security",
  "Vulnerability Management",
  "Compliance",
  "Subprocessors",
  "Legal Terms"
];

export function VendorDetailPage() {
  const { id = "" } = useParams();
  const vendor = useEntitiesStore((state) => state.vendors[id]);
  const risksMap = useEntitiesStore((state) => state.risks);
  const risks = useMemo(
    () => Object.values(risksMap).filter((risk) => risk.title.toLowerCase().includes(vendor?.name.toLowerCase() ?? "")),
    [risksMap, vendor?.name]
  );
  const people = useEntitiesStore((state) => state.people);
  const [tab, setTab] = useState("profile");
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  if (!vendor) return null;
  return (
    <div className="space-y-3">
      <header className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold">{vendor.name}</h1>
        <Badge>{vendor.tier}</Badge>
        <span className="text-sm text-[var(--text-secondary)]">{people[vendor.ownerId]?.name}</span>
        <Button variant="secondary" className="ml-auto">
          Send questionnaire
        </Button>
      </header>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { key: "profile", label: "Profile" },
          { key: "questionnaire", label: "Questionnaire" },
          { key: "contracts", label: "Contracts" },
          { key: "risks", label: "Risks" },
          { key: "activity", label: "Activity" }
        ]}
      />
      {tab === "profile" ? (
        <Card>
          <div className="grid gap-2 md:grid-cols-2">
            <div>Category: {vendor.category}</div>
            <div>Monthly spend: ${vendor.monthlySpend.toLocaleString()}</div>
            <div>Data processed: {vendor.dataProcessed.join(", ")}</div>
            <div>Data residency: {vendor.dataResidency}</div>
          </div>
        </Card>
      ) : null}
      {tab === "questionnaire" ? (
        <div className="space-y-2">
          {questionnaireCategories.map((category, index) => (
            <Card key={category}>
              <button type="button" onClick={() => setOpenCategory((prev) => (prev === category ? null : category))} className="flex w-full items-center justify-between text-left">
                <span>{category}</span>
                <span className="text-xs text-[var(--text-secondary)]">{50 + ((index * 7) % 50)}%</span>
              </button>
              <Progress value={50 + ((index * 7) % 50)} />
              {openCategory === category ? (
                <div className="mt-2 space-y-1 text-sm">
                  <div className="rounded-[6px] bg-[var(--bg-surface-2)] p-2">Is MFA enforced for all production access? <span className="text-[var(--success-fg)]">Yes</span></div>
                  <div className="rounded-[6px] bg-[var(--bg-surface-2)] p-2">Is customer data encrypted at rest? <span className="text-[var(--success-fg)]">Yes</span></div>
                  <div className="rounded-[6px] bg-[var(--bg-surface-2)] p-2">Are annual penetration tests performed? <span className="text-[var(--warning-fg)]">Partially</span></div>
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      ) : null}
      {tab === "contracts" ? (
        <Card>
          <div className="space-y-1 text-sm">
            <div>Master Subscription Agreement · {new Date(vendor.contractStartAt).toLocaleDateString()} – {new Date(vendor.contractEndAt).toLocaleDateString()}</div>
            <div>Data Processing Addendum · active</div>
            <div>Security Addendum · annual renewal</div>
          </div>
        </Card>
      ) : null}
      {tab === "risks" ? (
        <Card>
          {risks.length === 0 ? <div className="text-sm text-[var(--text-secondary)]">No linked risks currently.</div> : risks.map((risk) => <div key={risk.id}>{risk.title}</div>)}
        </Card>
      ) : null}
      {tab === "activity" ? <Card className="text-sm text-[var(--text-secondary)]">Recent vendor events appear here.</Card> : null}
    </div>
  );
}
