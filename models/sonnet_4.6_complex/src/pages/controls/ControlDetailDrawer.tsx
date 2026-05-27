import { useState } from "react";
import { format } from "date-fns";
import { ExternalLink, FileCheck, Tag } from "lucide-react";
import { Drawer } from "../../components/ui/Drawer";
import { Tabs, TabPanel } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { Combobox } from "../../components/ui/Combobox";
import { ControlStatusBadge } from "../../components/grc/ControlStatusBadge";
import { FrameworkChip } from "../../components/grc/FrameworkChip";
import { ActivityTimeline } from "../../components/grc/ActivityTimeline";
import { CommentThread } from "../../components/grc/CommentThread";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";
import type { Control } from "../../types";
import { clsx } from "clsx";
import { useToast } from "../../components/ui/Toast";
import { EVIDENCE } from "../../data/evidence";

interface Props {
  control: Control;
  open: boolean;
  onClose: () => void;
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "evidence", label: "Evidence" },
  { id: "mappings", label: "Mappings" },
  { id: "activity", label: "Activity" },
  { id: "comments", label: "Comments" },
];

export function ControlDetailDrawer({ control, open, onClose }: Props) {
  const [activeTab, setActiveTab] = useState("overview");
  const { updateControlOwner } = useEntitiesStore();
  const addToast = useToast();

  const relatedEvidence = EVIDENCE.filter((e) => e.controlIds.includes(control.id));
  const ownerOptions = PEOPLE.map((p) => ({ value: p.id, label: p.name }));

  function handleOwnerChange(ownerId: string) {
    updateControlOwner(control.id, ownerId);
    addToast({ title: "Owner updated", variant: "success" });
  }

  const tabsWithCounts = TABS.map((t) => {
    const count = t.id === "evidence" ? relatedEvidence.length :
                  t.id === "activity" ? control.activity.length :
                  t.id === "comments" ? control.comments.length : undefined;
    return count !== undefined ? { ...t, count } : { ...t };
  });

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={control.name}
      description={control.id}
      width="600px"
      headerActions={
        <Badge variant="outline" className="font-mono text-xs">{control.id}</Badge>
      }
    >
      <div className="flex flex-col h-full">
        <Tabs tabs={tabsWithCounts} activeTab={activeTab} onChange={setActiveTab} size="sm" />

        <div className="flex-1 overflow-y-auto">
          <TabPanel id="overview" activeTab={activeTab} className="p-5 space-y-5">
            {/* Status + Owner row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[var(--text-secondary)]">Status</label>
                <ControlStatusBadge status={control.status} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[var(--text-secondary)]">Owner</label>
                <Combobox
                  options={ownerOptions}
                  value={control.ownerId}
                  onChange={handleOwnerChange}
                  fullWidth
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[var(--text-secondary)]">Last Reviewed</label>
                <p className="text-sm text-[var(--text-primary)]">
                  {control.lastReviewedAt ? format(new Date(control.lastReviewedAt), "MMM d, yyyy") : "Never"}
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[var(--text-secondary)]">Next Review</label>
                <p className="text-sm text-[var(--text-primary)]">
                  {control.nextReviewAt ? format(new Date(control.nextReviewAt), "MMM d, yyyy") : "Not scheduled"}
                </p>
              </div>
            </div>

            <hr className="border-[var(--border-subtle)]" />

            <div>
              <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Description</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{control.description}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Implementation Guidance</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{control.implementationGuidance}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Test Procedure</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{control.testProcedure}</p>
            </div>
          </TabPanel>

          <TabPanel id="evidence" activeTab={activeTab} className="p-5">
            {relatedEvidence.length === 0 ? (
              <div className="py-8 text-center">
                <FileCheck size={32} className="mx-auto mb-2 text-[var(--text-tertiary)]" />
                <p className="text-sm text-[var(--text-tertiary)]">No evidence linked to this control.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {relatedEvidence.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-start justify-between gap-3 p-3 rounded-[6px] border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-2)] transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">{ev.name}</p>
                      <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
                        {ev.type.replace(/_/g, " ")} · {format(new Date(ev.collectedAt), "MMM d, yyyy")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant={
                        ev.status === "current" ? "success" :
                        ev.status === "expiring_soon" ? "warning" :
                        ev.status === "expired" ? "danger" : "default"
                      }>
                        {ev.status.replace(/_/g, " ")}
                      </Badge>
                      {ev.url && (
                        <a href={ev.url} target="_blank" rel="noreferrer" className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabPanel>

          <TabPanel id="mappings" activeTab={activeTab} className="p-5">
            <div className="space-y-3">
              <div>
                <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">
                  <Tag size={12} className="inline mr-1" />
                  Framework Mappings
                </h3>
                <div className="flex flex-wrap gap-2">
                  {control.frameworks.map((f) => (
                    <FrameworkChip key={f} framework={f} size="md" />
                  ))}
                </div>
              </div>
              {control.requirementIds.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Requirement IDs</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {control.requirementIds.map((r) => (
                      <span key={r} className={clsx(
                        "font-mono text-xs px-2 py-0.5 rounded-[4px] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border border-[var(--border)]"
                      )}>{r.replace("REQ-", "")}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabPanel>

          <TabPanel id="activity" activeTab={activeTab} className="p-5">
            <ActivityTimeline events={control.activity} />
          </TabPanel>

          <TabPanel id="comments" activeTab={activeTab} className="p-5">
            <CommentThread comments={control.comments} />
          </TabPanel>
        </div>
      </div>
    </Drawer>
  );
}
