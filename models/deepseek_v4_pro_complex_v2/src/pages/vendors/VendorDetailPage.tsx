// file: src/pages/vendors/VendorDetailPage.tsx
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { ArrowLeft, FileText, AlertTriangle, Clock } from "lucide-react";
import type { ID } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Tabs } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { Progress } from "../../components/ui/Progress";
import { Avatar } from "../../components/ui/Avatar";
import { useState } from "react";

const tierColors: Record<string, "danger" | "warning" | "info" | "default"> = {
  critical: "danger", high: "warning", medium: "info", low: "default",
};

export default function VendorDetailPage() {
  const { id } = useParams<{ id: ID }>();
  const navigate = useNavigate();
  const vendors = useEntitiesStore((s) => s.vendors);
  const people = useEntitiesStore((s) => s.people);
  const risks = useEntitiesStore((s) => s.risks);
  const [tab, setTab] = useState("profile");

  const vendor = vendors.find((v) => v.id === id);
  if (!vendor) return <div className="p-6 text-text-secondary">Vendor not found.</div>;

  const owner = people.find((p) => p.id === vendor.ownerId);
  const linkedRisks = risks.filter((r) => vendor.linkedRiskIds.includes(r.id));

  return (
    <div className="p-6">
      <button onClick={() => navigate("/app/vendors")} className="flex items-center gap-1 text-[13px] text-text-secondary hover:text-text-primary mb-4">
        <ArrowLeft className="h-4 w-4" /> Back to Vendors
      </button>

      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-[22px] font-semibold text-text-primary">{vendor.name}</h1>
            <Badge variant={tierColors[vendor.tier] as "danger" | "warning" | "info" | "default"}>{vendor.tier}</Badge>
          </div>
          <div className="text-[13px] text-text-secondary mt-1">{vendor.category} · ${vendor.monthlySpend.toLocaleString()}/mo</div>
        </div>
        {owner && <Avatar name={owner.name} size="md" />}
      </div>

      <Tabs tabs={[
        { id: "profile", label: "Profile" },
        { id: "questionnaire", label: "Questionnaire" },
        { id: "contracts", label: "Contracts" },
        { id: "risks", label: `Risks (${linkedRisks.length})` },
        { id: "activity", label: "Activity" },
      ]} activeTab={tab} onChange={setTab}>
        {tab === "profile" && (
          <div className="space-y-4">
            <Card>
              <div className="grid grid-cols-2 gap-4 text-[13px]">
                <div><span className="text-text-tertiary">Services:</span> <span className="text-text-primary">{vendor.servicesProvided}</span></div>
                <div><span className="text-text-tertiary">Data processed:</span> <span className="text-text-primary">{vendor.dataProcessed}</span></div>
                <div><span className="text-text-tertiary">Data residency:</span> <span className="text-text-primary">{vendor.dataResidency}</span></div>
                <div><span className="text-text-tertiary">Contact:</span> <span className="text-text-primary">{vendor.contactInfo.email}</span></div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-3 mb-2">
                <FileText className="h-4 w-4 text-accent" />
                <span className="text-[13px] font-medium text-text-primary">Questionnaire Completion</span>
              </div>
              <Progress value={vendor.questionnaireCompletion} size="md" color={vendor.questionnaireCompletion > 80 ? "success" : "warning"} />
              <span className="text-[12px] text-text-secondary ml-1">{vendor.questionnaireCompletion}% complete</span>
            </Card>
          </div>
        )}
        {tab === "questionnaire" && (
          <div className="space-y-3">
            {["Data Security", "Access Control", "Encryption", "Incident Response", "BC/DR", "Data Retention", "Sub-processors", "Compliance Certs", "Pen Testing", "Employee Screening", "Physical Security", "Change Management"].map((cat, i) => (
              <div key={cat} className="flex items-center gap-3 p-3 rounded border border-border-subtle bg-bg-surface">
                <span className="text-[11px] text-text-tertiary mono w-6">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[13px] text-text-primary flex-1">{cat}</span>
                <Badge variant={i < Math.ceil((vendor.questionnaireCompletion / 100) * 12) ? "success" : "warning"} className="text-[10px]">
                  {i < Math.ceil((vendor.questionnaireCompletion / 100) * 12) ? "Complete" : "Pending"}
                </Badge>
              </div>
            ))}
          </div>
        )}
        {tab === "contracts" && (
          <div className="space-y-3">
            {vendor.contracts.map((c) => (
              <Card key={c.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[14px] font-medium text-text-primary">{c.name}</span>
                  <Badge variant={c.renewalStatus === "active" ? "success" : c.renewalStatus === "expiring" ? "warning" : "danger"}>{c.renewalStatus}</Badge>
                </div>
                <div className="text-[12px] text-text-secondary">
                  {format(new Date(c.startDate), "MMM d, yyyy")} — {format(new Date(c.endDate), "MMM d, yyyy")}
                </div>
              </Card>
            ))}
          </div>
        )}
        {tab === "risks" && (
          <div className="space-y-2">
            {linkedRisks.length === 0 ? (
              <p className="text-[13px] text-text-tertiary py-4">No linked risks.</p>
            ) : linkedRisks.map((r) => (
              <button key={r.id} onClick={() => navigate(`/app/risks`)} className="w-full text-left p-3 rounded border border-border-subtle hover:bg-bg-surface-2 flex items-center gap-3">
                <AlertTriangle className="h-4 w-4 text-[var(--warning-fg)]" />
                <div className="flex-1">
                  <div className="text-[13px] font-medium text-text-primary">{r.title}</div>
                  <div className="text-[11px] text-text-tertiary">Score: {r.inherentScore} → {r.residualScore}</div>
                </div>
                <Badge>{r.status}</Badge>
              </button>
            ))}
          </div>
        )}
        {tab === "activity" && (
          <div className="space-y-3">
            {vendor.activity.length === 0 ? (
              <p className="text-[13px] text-text-tertiary py-4">No activity recorded.</p>
            ) : (
              <div className="relative pl-6 border-l-2 border-border-subtle space-y-3">
                {vendor.activity.map((a) => (
                  <div key={a.id} className="relative -left-[25px] flex items-start gap-2">
                    <Clock className="mt-0.5 h-3.5 w-3.5 text-text-tertiary" />
                    <div>
                      <div className="text-[13px] text-text-primary">{a.description}</div>
                      <div className="text-[11px] text-text-tertiary">{a.actorName} · {format(new Date(a.timestamp), "MMM d, h:mm a")}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Tabs>
    </div>
  );
}
