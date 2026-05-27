import { useState } from "react";
import { Drawer } from "../../components/ui/Drawer";
import { Tabs, TabPanel } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { ActivityTimeline } from "../../components/grc/ActivityTimeline";
import { CommentThread } from "../../components/grc/CommentThread";
import { RiskScoreBadge } from "../../components/grc/RiskScoreBadge";
import { PEOPLE } from "../../data/people";
import { CONTROLS } from "../../data/controls";
import type { Risk, RiskStatus } from "../../types";
import { RISK_STATUS_LABELS } from "../../types";
import { format } from "date-fns";

interface Props {
  risk: Risk;
  open: boolean;
  onClose: () => void;
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "treatment", label: "Treatment" },
  { id: "controls", label: "Linked Controls" },
  { id: "activity", label: "Activity" },
  { id: "comments", label: "Comments" },
];

const STATUS_VARIANT: Record<RiskStatus, "default" | "warning" | "info" | "success" | "danger"> = {
  identified: "default",
  assessed: "info",
  mitigating: "warning",
  accepted: "success",
  closed: "default",
};

export function RiskDetailDrawer({ risk, open, onClose }: Props) {
  const [activeTab, setActiveTab] = useState("overview");
  const owner = PEOPLE.find((p) => p.id === risk.ownerId);
  const linkedControls = CONTROLS.filter((c) => risk.linkedControlIds.includes(c.id));

  const tabsWithCounts = TABS.map((t) => {
    const count = t.id === "controls" ? linkedControls.length :
                  t.id === "activity" ? risk.activity.length :
                  t.id === "comments" ? risk.comments.length : undefined;
    return count !== undefined ? { ...t, count } : { ...t };
  });

  return (
    <Drawer open={open} onClose={onClose} title={risk.title} description={risk.id} width="580px">
      <Tabs tabs={tabsWithCounts} activeTab={activeTab} onChange={setActiveTab} size="sm" />

      <div className="overflow-y-auto flex-1">
        <TabPanel id="overview" activeTab={activeTab} className="p-5 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Severity</label>
              <div className="mt-1"><RiskScoreBadge score={risk.riskScore} severity={risk.severity} /></div>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Status</label>
              <div className="mt-1"><Badge variant={STATUS_VARIANT[risk.status]}>{RISK_STATUS_LABELS[risk.status]}</Badge></div>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Likelihood</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{risk.likelihood} / 5</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Impact</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{risk.impact} / 5</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Owner</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{owner?.name ?? "—"}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Category</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{risk.category}</p>
            </div>
            {risk.dueDate && (
              <div>
                <label className="text-xs font-medium text-[var(--text-secondary)]">Due Date</label>
                <p className="text-sm text-[var(--text-primary)] mt-1">{format(new Date(risk.dueDate), "MMM d, yyyy")}</p>
              </div>
            )}
          </div>

          <hr className="border-[var(--border-subtle)]" />

          <div>
            <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Description</h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{risk.description}</p>
          </div>
        </TabPanel>

        <TabPanel id="treatment" activeTab={activeTab} className="p-5 space-y-4">
          <div>
            <label className="text-xs font-medium text-[var(--text-secondary)]">Treatment Type</label>
            <p className="text-sm text-[var(--text-primary)] mt-1 capitalize font-medium">{risk.treatment}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Treatment Plan</h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{risk.treatmentPlan || "No treatment plan documented."}</p>
          </div>
        </TabPanel>

        <TabPanel id="controls" activeTab={activeTab} className="p-5">
          {linkedControls.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)] py-4">No controls linked to this risk.</p>
          ) : (
            <div className="space-y-2">
              {linkedControls.map((ctrl) => (
                <div key={ctrl.id} className="flex items-center gap-3 p-3 rounded-[6px] border border-[var(--border-subtle)]">
                  <span className="font-mono text-xs text-[var(--text-tertiary)] shrink-0">{ctrl.id}</span>
                  <span className="flex-1 text-sm text-[var(--text-primary)] truncate">{ctrl.name}</span>
                </div>
              ))}
            </div>
          )}
        </TabPanel>

        <TabPanel id="activity" activeTab={activeTab} className="p-5">
          <ActivityTimeline events={risk.activity} />
        </TabPanel>

        <TabPanel id="comments" activeTab={activeTab} className="p-5">
          <CommentThread comments={risk.comments} />
        </TabPanel>
      </div>
    </Drawer>
  );
}
