// file: src/pages/frameworks/FrameworksPage.tsx
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { Shield } from "lucide-react";
import type { Framework } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Card } from "../../components/ui/Card";
import { Progress } from "../../components/ui/Progress";
import { Avatar } from "../../components/ui/Avatar";

export default function FrameworksPage() {
  const navigate = useNavigate();
  const frameworks = useEntitiesStore((s) => s.frameworks);
  const controls = useEntitiesStore((s) => s.controls);
  const people = useEntitiesStore((s) => s.people);

  function getStats(fw: Framework) {
    const fwControls = controls.filter((c) =>
      c.frameworkRequirements.some((fr) => fr.frameworkKey === fw.key)
    );
    const total = fwControls.length;
    const implemented = fwControls.filter((c) => c.status === "implemented").length;
    return { total, implemented, pct: total > 0 ? Math.round((implemented / total) * 100) : 0 };
  }

  return (
    <div className="p-6">
      <h1 className="text-[24px] font-semibold text-text-primary mb-6">Frameworks</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {frameworks.map((fw) => {
          const stats = getStats(fw);
          const owner = people.find((p) => p.id === fw.ownerId);
          return (
            <button
              key={fw.id}
              onClick={() => navigate(`/app/frameworks/${fw.key}`)}
              className="text-left"
            >
              <Card className="hover:border-border cursor-pointer transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-5 w-5 text-accent" />
                  <h3 className="text-[15px] font-semibold text-text-primary">{fw.name}</h3>
                </div>
                <div className="text-[12px] text-text-tertiary mb-1">Version {fw.version}</div>
                <div className="flex items-center gap-2 mb-2">
                  <Progress value={stats.pct} size="md" color={stats.pct > 70 ? "success" : stats.pct > 40 ? "accent" : "warning"} className="flex-1" />
                  <span className="text-[12px] font-medium text-text-secondary tabular-nums">{stats.pct}%</span>
                </div>
                <div className="text-[12px] text-text-tertiary mb-1">{stats.implemented}/{stats.total} controls implemented</div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-border-subtle">
                  <div className="text-[11px] text-text-tertiary">
                    Last assessed: {format(new Date(fw.lastAssessmentDate), "MMM d, yyyy")}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  {owner && <Avatar name={owner.name} size="sm" />}
                  <span className="text-[12px] text-text-secondary">{owner?.name}</span>
                </div>
              </Card>
            </button>
          );
        })}
      </div>
    </div>
  );
}
