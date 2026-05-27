import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, ExternalLink, Globe, Mail, Calendar, DollarSign } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { RISKS } from "../../data/risks";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Progress } from "../../components/ui/Progress";
import { Tabs, TabPanel } from "../../components/ui/Tabs";
import { ActivityTimeline } from "../../components/grc/ActivityTimeline";
import { RiskScoreBadge } from "../../components/grc/RiskScoreBadge";
import type { VendorTier } from "../../types";

const TIER_VARIANT: Record<VendorTier, "danger" | "warning" | "info" | "default"> = {
  critical: "danger",
  high: "warning",
  medium: "info",
  low: "default",
};

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "questionnaire", label: "Questionnaire" },
  { id: "contracts", label: "Contracts" },
  { id: "risks", label: "Risks" },
  { id: "activity", label: "Activity" },
];

export default function VendorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { vendors } = useEntitiesStore();
  const [activeTab, setActiveTab] = useState("profile");

  const vendor = vendors.find((v) => v.id === id);

  if (!vendor) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3">
        <p className="text-sm text-[var(--text-secondary)]">Vendor not found.</p>
        <Button variant="secondary" onClick={() => navigate("/app/vendors")}>Back to Vendors</Button>
      </div>
    );
  }

  const linkedRisks = RISKS.filter((r) => vendor.linkedRiskIds.includes(r.id));
  const daysToExpiry = Math.ceil((new Date(vendor.contractEnd).getTime() - Date.now()) / 86400000);
  const expiringSoon = daysToExpiry < 90;

  const tabsWithCounts = TABS.map((t) => {
    const count = t.id === "risks" ? linkedRisks.length :
                  t.id === "activity" ? vendor.activity.length : undefined;
    return count !== undefined ? { ...t, count } : { ...t };
  });

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center gap-3">
        <button onClick={() => navigate("/app/vendors")} className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
          <ArrowLeft size={16} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold text-[var(--text-primary)] truncate">{vendor.name}</h1>
            <Badge variant={TIER_VARIANT[vendor.tier]}>{vendor.tier}</Badge>
          </div>
          <p className="text-sm text-[var(--text-tertiary)]">{vendor.category}</p>
        </div>
        <a href={vendor.website} target="_blank" rel="noopener noreferrer">
          <Button variant="secondary" size="sm">
            <ExternalLink size={13} />
            Visit site
          </Button>
        </a>
      </div>

      <Tabs tabs={tabsWithCounts} activeTab={activeTab} onChange={setActiveTab} size="sm" className="px-6 border-b border-[var(--border-subtle)]" />

      <div className="flex-1 overflow-y-auto">
        <TabPanel id="profile" activeTab={activeTab} className="p-6 space-y-6 max-w-2xl">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Primary Contact</label>
              <p className="text-sm text-[var(--text-primary)] mt-1 font-medium">{vendor.primaryContactName}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Mail size={11} className="text-[var(--text-tertiary)]" />
                <a href={`mailto:${vendor.primaryContactEmail}`} className="text-xs text-[var(--link)] hover:underline">{vendor.primaryContactEmail}</a>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Website</label>
              <div className="flex items-center gap-1 mt-1">
                <Globe size={12} className="text-[var(--text-tertiary)]" />
                <a href={vendor.website} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--link)] hover:underline truncate">{vendor.website.replace("https://", "")}</a>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Last Reviewed</label>
              <p className={clsx("text-sm mt-1", !vendor.lastReviewedAt ? "text-[var(--danger-fg)]" : "text-[var(--text-primary)]")}>
                {vendor.lastReviewedAt ? format(new Date(vendor.lastReviewedAt), "MMM d, yyyy") : "Not reviewed"}
              </p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Added On</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{format(new Date(vendor.createdAt), "MMM d, yyyy")}</p>
            </div>
          </div>
          <hr className="border-[var(--border-subtle)]" />
          <div>
            <label className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">Description</label>
            <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">{vendor.description}</p>
          </div>
        </TabPanel>

        <TabPanel id="questionnaire" activeTab={activeTab} className="p-6 max-w-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Security Questionnaire</h3>
            <Badge variant={vendor.questionnaireCompletionPct === 100 ? "success" : vendor.questionnaireCompletionPct >= 70 ? "warning" : "danger"}>
              {vendor.questionnaireCompletionPct === 100 ? "Complete" : vendor.questionnaireCompletionPct >= 70 ? "In Progress" : "Incomplete"}
            </Badge>
          </div>
          <Progress value={vendor.questionnaireCompletionPct} label={`${vendor.questionnaireCompletionPct}% complete`} size="md" />
          <div className="rounded-[6px] border border-[var(--border)] p-4 space-y-3 bg-[var(--bg-surface)]">
            {["Data handling practices", "Encryption standards", "Access control policies", "Incident response plan", "Business continuity"].map((item, i) => {
              const done = (vendor.questionnaireCompletionPct / 100) * 5 > i;
              return (
                <div key={item} className="flex items-center gap-3">
                  <div className={clsx("w-4 h-4 rounded-full border flex items-center justify-center shrink-0",
                    done ? "bg-[var(--success-fg)] border-[var(--success-fg)]" : "border-[var(--border-strong)]"
                  )}>
                    {done && <svg width="8" height="6" viewBox="0 0 8 6"><path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>}
                  </div>
                  <span className={clsx("text-sm", done ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]")}>{item}</span>
                </div>
              );
            })}
          </div>
          <Button size="sm" variant="secondary">Send questionnaire reminder</Button>
        </TabPanel>

        <TabPanel id="contracts" activeTab={activeTab} className="p-6 max-w-xl space-y-4">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">Contract Details</h3>
          <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)]">
            {[
              { label: "Contract Start", value: format(new Date(vendor.contractStart), "MMMM d, yyyy"), icon: Calendar },
              { label: "Contract End", value: format(new Date(vendor.contractEnd), "MMMM d, yyyy"), icon: Calendar },
              { label: "Monthly Spend", value: `$${vendor.monthlySpend.toLocaleString()}/mo`, icon: DollarSign },
              { label: "Annual Value", value: `$${(vendor.monthlySpend * 12).toLocaleString()}/yr`, icon: DollarSign },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-3">
                <Icon size={14} className="text-[var(--text-tertiary)] shrink-0" />
                <span className="text-xs text-[var(--text-secondary)] w-32 shrink-0">{label}</span>
                <span className="text-sm text-[var(--text-primary)] font-medium">{value}</span>
              </div>
            ))}
          </div>
          {expiringSoon && (
            <div className="rounded-[6px] bg-[var(--warning-bg)] border border-[var(--warning-border)] px-4 py-3">
              <p className="text-sm text-[var(--warning-fg)] font-medium">Contract expires in {daysToExpiry} days</p>
              <p className="text-xs text-[var(--warning-fg)] opacity-80 mt-0.5">Renewal discussion should be initiated soon.</p>
            </div>
          )}
        </TabPanel>

        <TabPanel id="risks" activeTab={activeTab} className="p-6">
          {linkedRisks.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)] py-4">No risks linked to this vendor.</p>
          ) : (
            <div className="space-y-2">
              {linkedRisks.map((risk) => (
                <div key={risk.id} className="flex items-center gap-3 p-3 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <span className="font-mono text-xs text-[var(--text-tertiary)] shrink-0 w-20">{risk.id}</span>
                  <span className="flex-1 text-sm text-[var(--text-primary)] truncate">{risk.title}</span>
                  <RiskScoreBadge score={risk.riskScore} severity={risk.severity} />
                </div>
              ))}
            </div>
          )}
        </TabPanel>

        <TabPanel id="activity" activeTab={activeTab} className="p-6">
          <ActivityTimeline events={vendor.activity} />
        </TabPanel>
      </div>
    </div>
  );
}
