import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronDown, ChevronRight, ArrowLeft } from "lucide-react";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { FRAMEWORKS, getRequirementsByFramework } from "../../data/frameworks";
import { ControlStatusBadge } from "../../components/grc/ControlStatusBadge";
import { ControlDetailDrawer } from "../controls/ControlDetailDrawer";
import { Progress } from "../../components/ui/Progress";
import type { Control, FrameworkKey, ControlStatus } from "../../types";
import { EmptyState } from "../../components/ui/EmptyState";
import { ShieldCheck } from "lucide-react";

export default function FrameworkDetailPage() {
  const { key } = useParams<{ key: string }>();
  const { controls } = useEntitiesStore();
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());
  const [drawerControl, setDrawerControl] = useState<Control | null>(null);

  const framework = FRAMEWORKS.find((f) => f.key === key);

  if (!framework) {
    return (
      <EmptyState icon={ShieldCheck} headline="Framework not found" copy={`No framework with key "${key}"`} />
    );
  }

  const fwKey = framework.key as FrameworkKey;
  const requirements = getRequirementsByFramework(fwKey);
  const fwControls = controls.filter((c) => c.frameworks.includes(fwKey));

  // Group requirements by category
  const categories = Array.from(new Set(requirements.map((r) => r.category)));

  const byStatus = (["implemented","in_progress","needs_review","failing","not_started"] as ControlStatus[]).reduce(
    (acc, s) => ({ ...acc, [s]: fwControls.filter((c) => c.status === s).length }),
    {} as Record<ControlStatus, number>
  );
  const implemented = byStatus["implemented"] ?? 0;
  const pct = fwControls.length > 0 ? Math.round((implemented / fwControls.length) * 100) : 0;

  function toggleSection(cat: string) {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }

  return (
    <div className="p-6 max-w-[1200px] mx-auto">
      <Link
        to="/app/frameworks"
        className="inline-flex items-center gap-1 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] mb-4 transition-colors"
      >
        <ArrowLeft size={14} /> Frameworks
      </Link>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">{framework.name}</h1>
        <p className="text-sm text-[var(--text-tertiary)] mt-1">{framework.description}</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {(["implemented","in_progress","needs_review","failing"] as ControlStatus[]).map((status) => (
          <div key={status} className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-[8px] p-4">
            <p className="text-xs text-[var(--text-tertiary)] font-medium">{status.replace(/_/g, " ")}</p>
            <p className="text-2xl font-bold text-[var(--text-primary)] mt-1">{byStatus[status] ?? 0}</p>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-[8px] p-4 mb-6">
        <Progress
          value={pct}
          label={`${pct}% implemented · ${implemented} of ${fwControls.length} controls`}
          showValue
          size="md"
          variant={pct >= 80 ? "success" : pct >= 60 ? "default" : "warning"}
        />
      </div>

      {/* Controls by category */}
      <div className="space-y-2">
        {categories.map((category) => {
          const catReqs = requirements.filter((r) => r.category === category);
          const catControls = fwControls.filter((c) =>
            c.requirementIds.some((rid) => catReqs.some((r) => r.id === rid))
          );
          const isCollapsed = collapsedSections.has(category);

          return (
            <div key={category} className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-[8px] overflow-hidden">
              <button
                onClick={() => toggleSection(category)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 hover:bg-[var(--bg-surface-2)] transition-colors"
              >
                <div className="flex items-center gap-2">
                  {isCollapsed ? <ChevronRight size={16} className="text-[var(--text-tertiary)]" /> : <ChevronDown size={16} className="text-[var(--text-tertiary)]" />}
                  <span className="font-medium text-sm text-[var(--text-primary)]">{category}</span>
                  <span className="text-xs text-[var(--text-tertiary)]">({catControls.length} controls)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {catControls.some((c) => c.status === "failing") && (
                    <span className="w-2 h-2 rounded-full bg-[var(--danger-fg)]" />
                  )}
                  <span className="text-xs text-[var(--text-tertiary)]">
                    {catControls.filter((c) => c.status === "implemented").length}/{catControls.length}
                  </span>
                </div>
              </button>

              {!isCollapsed && (
                <div className="border-t border-[var(--border-subtle)]">
                  {catReqs.map((req) => {
                    const reqControls = fwControls.filter((c) => c.requirementIds.includes(req.id));
                    return (
                      <div key={req.id} className="border-b border-[var(--border-subtle)] last:border-0">
                        <div className="px-4 py-2 bg-[var(--bg-surface-2)]">
                          <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">{req.code}</span>
                          <span className="text-xs text-[var(--text-secondary)] ml-2">{req.title}</span>
                        </div>
                        {reqControls.length === 0 ? (
                          <p className="px-6 py-3 text-xs text-[var(--text-tertiary)]">No controls mapped</p>
                        ) : (
                          reqControls.map((ctrl) => (
                            <div
                              key={ctrl.id}
                              className={clsx(
                                "flex items-center gap-4 px-6 py-3 hover:bg-[var(--bg-surface-2)] transition-colors cursor-pointer",
                                "border-t border-[var(--border-subtle)] first:border-t-0"
                              )}
                              onClick={() => setDrawerControl(ctrl)}
                            >
                              <span className="font-mono text-xs text-[var(--text-tertiary)] w-24 shrink-0">{ctrl.id}</span>
                              <span className="flex-1 text-sm text-[var(--text-primary)] truncate">{ctrl.name}</span>
                              <ControlStatusBadge status={ctrl.status} />
                            </div>
                          ))
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {drawerControl && (
        <ControlDetailDrawer
          control={drawerControl}
          open={!!drawerControl}
          onClose={() => setDrawerControl(null)}
        />
      )}
    </div>
  );
}
