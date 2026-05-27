import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Drawer } from "../../components/ui/Drawer";
import { Tabs, TabPanel } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { ActivityTimeline } from "../../components/grc/ActivityTimeline";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";
import { PEOPLE } from "../../data/people";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { format } from "date-fns";
import { clsx } from "clsx";
import type { PolicyState } from "../../types";

const STATE_VARIANT: Record<PolicyState, "default" | "info" | "warning" | "success" | "danger"> = {
  draft: "default", in_review: "warning", approved: "info", published: "success", retired: "danger",
};
const STATE_LABELS: Record<PolicyState, string> = {
  draft: "Draft", in_review: "In Review", approved: "Approved", published: "Published", retired: "Retired",
};
const STATE_OPTIONS: Array<{ value: PolicyState; label: string }> = [
  { value: "draft", label: "Draft" },
  { value: "in_review", label: "In Review" },
  { value: "approved", label: "Approved" },
  { value: "published", label: "Published" },
  { value: "retired", label: "Retired" },
];

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "content", label: "Content" },
  { id: "versions", label: "Versions" },
  { id: "activity", label: "Activity" },
];

export default function PolicyDetailDrawer() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { policies, updatePolicyState } = useEntitiesStore();
  const [activeTab, setActiveTab] = useState("overview");

  const policy = policies.find((p) => p.id === id);

  if (!policy) return null;

  const owner = PEOPLE.find((p) => p.id === policy.ownerId);
  const approvers = PEOPLE.filter((p) => policy.approverIds.includes(p.id));
  const latestVersion = policy.versions[policy.versions.length - 1];

  const tabsWithCounts = TABS.map((t) => {
    const count = t.id === "versions" ? policy.versions.length :
                  t.id === "activity" ? policy.activity.length : undefined;
    return count !== undefined ? { ...t, count } : { ...t };
  });

  return (
    <Drawer open onClose={() => navigate("/app/policies")} title={policy.title} description={policy.id} width="560px">
      <Tabs tabs={tabsWithCounts} activeTab={activeTab} onChange={setActiveTab} size="sm" />

      <div className="overflow-y-auto flex-1">
        <TabPanel id="overview" activeTab={activeTab} className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant={STATE_VARIANT[policy.state]}>{STATE_LABELS[policy.state]}</Badge>
            <Select
              value={policy.state}
              onChange={(e) => updatePolicyState(policy.id, e.target.value as PolicyState)}
              options={STATE_OPTIONS}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Owner</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{owner?.name ?? "—"}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Current Version</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">v{policy.currentVersion}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Next Review</label>
              <p className={clsx("text-sm mt-1",
                new Date(policy.nextReviewAt) < new Date(Date.now() + 30 * 86400000) ? "text-[var(--warning-fg)]" : "text-[var(--text-primary)]"
              )}>{format(new Date(policy.nextReviewAt), "MMM d, yyyy")}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Category</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{policy.category}</p>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-secondary)]">Approvers</label>
            <p className="text-sm text-[var(--text-primary)] mt-1">{approvers.map((p) => p.name).join(", ") || "—"}</p>
          </div>
          {policy.linkedControlIds.length > 0 && (
            <div>
              <label className="text-xs font-medium text-[var(--text-secondary)]">Linked Controls</label>
              <p className="text-sm text-[var(--text-primary)] mt-1">{policy.linkedControlIds.join(", ")}</p>
            </div>
          )}
        </TabPanel>

        <TabPanel id="content" activeTab={activeTab} className="p-5">
          {latestVersion ? (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide">Current Content (v{latestVersion.version})</span>
                <span className="text-xs text-[var(--text-tertiary)]">{format(new Date(latestVersion.publishedAt), "MMM d, yyyy")}</span>
              </div>
              <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{latestVersion.content}</p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--text-tertiary)]">No content available.</p>
          )}
        </TabPanel>

        <TabPanel id="versions" activeTab={activeTab} className="p-5">
          <div className="space-y-4">
            {[...policy.versions].reverse().map((ver, i) => {
              const isLatest = i === 0;
              const prev = policy.versions[policy.versions.length - 1 - i - 1];
              return (
                <div key={ver.version} className={clsx("rounded-[6px] border p-4", isLatest ? "border-[var(--accent)] bg-[var(--bg-surface)]" : "border-[var(--border-subtle)] bg-[var(--bg-surface)]")}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">v{ver.version}</span>
                      {isLatest && <Badge variant="info">Current</Badge>}
                    </div>
                    <span className="text-xs text-[var(--text-tertiary)]">{format(new Date(ver.publishedAt), "MMM d, yyyy")}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-2 italic">{ver.changeNote}</p>
                  {prev && (
                    <details className="mt-2">
                      <summary className="text-xs text-[var(--text-tertiary)] cursor-pointer hover:text-[var(--text-secondary)]">Compare with v{prev.version}</summary>
                      <div className="mt-2 grid grid-cols-1 gap-2">
                        <div className="rounded bg-[var(--bg-surface-2)] p-2">
                          <p className="text-[10px] font-semibold text-[var(--success-fg)] mb-1">v{ver.version} (current)</p>
                          <p className="text-xs text-[var(--text-secondary)]">{ver.content.slice(0, 150)}…</p>
                        </div>
                        <div className="rounded bg-[var(--bg-surface-2)] p-2">
                          <p className="text-[10px] font-semibold text-[var(--text-tertiary)] mb-1">v{prev.version} (previous)</p>
                          <p className="text-xs text-[var(--text-tertiary)]">{prev.content.slice(0, 150)}…</p>
                        </div>
                      </div>
                    </details>
                  )}
                </div>
              );
            })}
          </div>
        </TabPanel>

        <TabPanel id="activity" activeTab={activeTab} className="p-5">
          <ActivityTimeline events={policy.activity} />
        </TabPanel>
      </div>

      <div className="px-5 py-4 border-t border-[var(--border-subtle)] flex items-center justify-end gap-2">
        <Button variant="ghost" onClick={() => navigate("/app/policies")}>Close</Button>
      </div>
    </Drawer>
  );
}
