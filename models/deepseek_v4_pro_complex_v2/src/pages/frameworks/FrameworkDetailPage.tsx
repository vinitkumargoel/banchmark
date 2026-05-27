// file: src/pages/frameworks/FrameworkDetailPage.tsx
import { useState } from "react";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import { ChevronDown, ChevronRight, Download } from "lucide-react";
import clsx from "clsx";
import type { FrameworkKey } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { StatusDot } from "../../components/ui/StatusDot";
import { Avatar } from "../../components/ui/Avatar";
import { ControlDrawer } from "../../components/grc/ControlDrawer";

const statusColors: Record<string, "success" | "warning" | "danger" | "info" | "neutral"> = {
  implemented: "success",
  in_progress: "info",
  needs_review: "warning",
  failing: "danger",
  not_started: "neutral",
};

export default function FrameworkDetailPage() {
  const { key } = useParams<{ key: FrameworkKey }>();
  const frameworks = useEntitiesStore((s) => s.frameworks);
  const controls = useEntitiesStore((s) => s.controls);
  const evidence = useEntitiesStore((s) => s.evidence);
  const people = useEntitiesStore((s) => s.people);

  const framework = frameworks.find((fw) => fw.key === key);
  const [openSections, setOpenSections] = useState<Set<string>>(new Set());
  const [drawerControlId, setDrawerControlId] = useState<string | null>(null);

  if (!framework) {
    return <div className="p-6 text-text-secondary">Framework not found.</div>;
  }

  const fwControls = controls.filter((c) =>
    c.frameworkRequirements.some((fr) => fr.frameworkKey === framework.key)
  );

  const stats = {
    total: fwControls.length,
    implemented: fwControls.filter((c) => c.status === "implemented").length,
    in_progress: fwControls.filter((c) => c.status === "in_progress").length,
    needs_review: fwControls.filter((c) => c.status === "needs_review").length,
    failing: fwControls.filter((c) => c.status === "failing").length,
    not_started: fwControls.filter((c) => c.status === "not_started").length,
  };

  const toggleSection = (sectionId: string) => {
    const next = new Set(openSections);
    if (next.has(sectionId)) next.delete(sectionId);
    else next.add(sectionId);
    setOpenSections(next);
  };

  // Assign controls to sections based on index ranges
  const controlsBySection = framework.sections.map((sec, i) => {
    const start = Math.floor((i / framework.sections.length) * fwControls.length);
    const end = Math.floor(((i + 1) / framework.sections.length) * fwControls.length);
    return { section: sec, controls: fwControls.slice(start, end) };
  });

  const drawerControl = fwControls.find((c) => c.id === drawerControlId) ?? null;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-[24px] font-semibold text-text-primary">{framework.name}</h1>
          <p className="text-[13px] text-text-secondary">{framework.description}</p>
        </div>
        <Button size="sm" variant="secondary">
          <Download className="h-4 w-4" /> Export report
        </Button>
      </div>

      {/* Stat strip */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-6">
        {[
          { label: "Total", value: stats.total, color: "" },
          { label: "Implemented", value: stats.implemented, color: "border-t-[var(--success-fg)]" },
          { label: "In Progress", value: stats.in_progress, color: "border-t-[var(--info-fg)]" },
          { label: "Needs Review", value: stats.needs_review, color: "border-t-[var(--warning-fg)]" },
          { label: "Failing", value: stats.failing, color: "border-t-[var(--danger-fg)]" },
          { label: "Not Started", value: stats.not_started, color: "border-t-[var(--text-tertiary)]" },
        ].map((s) => (
          <div key={s.label} className={clsx("rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface px-3 py-2 border-t-2", s.color)}>
            <div className="text-[10px] font-medium uppercase tracking-[0.06em] text-text-tertiary">{s.label}</div>
            <div className="text-[20px] font-semibold text-text-primary tabular-nums">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-2">
        {controlsBySection.map(({ section, controls: secControls }) => (
          <div key={section.id} className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface">
            <button
              onClick={() => toggleSection(section.id)}
              className="flex items-center gap-2 w-full px-4 py-3 text-left hover:bg-bg-surface-2 transition-colors"
            >
              {openSections.has(section.id) ? (
                <ChevronDown className="h-4 w-4 text-text-tertiary" />
              ) : (
                <ChevronRight className="h-4 w-4 text-text-tertiary" />
              )}
              <div>
                <div className="text-[14px] font-semibold text-text-primary">{section.name}</div>
                <div className="text-[12px] text-text-tertiary">{section.description}</div>
              </div>
              <span className="ml-auto text-[12px] text-text-tertiary tabular-nums">{secControls.length} controls</span>
            </button>
            {openSections.has(section.id) && (
              <div className="border-t border-border-subtle">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border-subtle">
                      <th className="px-4 py-2 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary">ID</th>
                      <th className="px-4 py-2 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary">Name</th>
                      <th className="px-4 py-2 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary">Status</th>
                      <th className="px-4 py-2 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary">Owner</th>
                      <th className="px-4 py-2 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary">Evidence</th>
                      <th className="px-4 py-2 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary">Last Reviewed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {secControls.map((c) => {
                      const p = people.find((pp) => pp.id === c.ownerId);
                      const evCount = evidence.filter((e) => e.controlIds.includes(c.id)).length;
                      return (
                        <tr
                          key={c.id}
                          className="border-b border-border-subtle hover:bg-bg-surface-2 cursor-pointer transition-colors"
                          style={{ height: "var(--density-table-row)" }}
                          onClick={() => setDrawerControlId(c.id)}
                        >
                          <td className="px-4 text-[12px] text-text-primary mono">{c.id}</td>
                          <td className="px-4 text-[13px] text-text-primary font-medium">{c.name}</td>
                          <td className="px-4">
                            <span className="flex items-center gap-1.5">
                              <StatusDot color={statusColors[c.status] as "success" | "warning" | "danger" | "info" | "neutral"} />
                              <Badge variant={statusColors[c.status] as "success" | "warning" | "danger" | "info"}>
                                {c.status.replace(/_/g, " ")}
                              </Badge>
                            </span>
                          </td>
                          <td className="px-4">{p && <Avatar name={p.name} size="sm" />}</td>
                          <td className="px-4 text-[12px] text-text-secondary tabular-nums">{evCount}</td>
                          <td className="px-4 text-[12px] text-text-secondary">{format(new Date(c.lastReviewed), "MMM d, yyyy")}</td>
                        </tr>
                      );
                    })}
                    {secControls.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-4 text-center text-[13px] text-text-tertiary">
                          No controls in this section.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {drawerControl && (
        <ControlDrawer
          control={drawerControl}
          open={true}
          onClose={() => setDrawerControlId(null)}
        />
      )}
    </div>
  );
}
