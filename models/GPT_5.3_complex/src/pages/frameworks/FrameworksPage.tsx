import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Card, Progress } from "../../components/ui";
import { useEntitiesStore } from "../../stores";

export function FrameworksPage() {
  const frameworksMap = useEntitiesStore((state) => state.frameworks);
  const controlsMap = useEntitiesStore((state) => state.controls);
  const frameworks = useMemo(() => Object.values(frameworksMap), [frameworksMap]);
  const controls = useMemo(() => Object.values(controlsMap), [controlsMap]);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Frameworks</h1>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {frameworks.map((framework) => {
          const rows = controls.filter((control) => control.frameworkRequirements.some((item) => item.framework === framework.key));
          const implemented = rows.filter((control) => control.status === "implemented").length;
          const pct = rows.length ? Math.round((implemented / rows.length) * 100) : 0;
          return (
            <Link key={framework.id} to={`/app/frameworks/${framework.key}`}>
              <Card className="space-y-2 hover:border-[var(--border-strong)]">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold">{framework.name}</h2>
                  <span className="text-xs text-[var(--text-secondary)]">{framework.version}</span>
                </div>
                <Progress value={pct} />
                <div className="grid grid-cols-2 gap-1 text-xs text-[var(--text-secondary)]">
                  <span>Total controls</span>
                  <span className="text-right tabular">{rows.length}</span>
                  <span>Implemented</span>
                  <span className="text-right tabular">{implemented}%</span>
                  <span>Last assessment</span>
                  <span className="text-right">{new Date(framework.lastAssessmentDate).toLocaleDateString()}</span>
                  <span>Next audit</span>
                  <span className="text-right">{new Date(framework.nextAuditDate).toLocaleDateString()}</span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
