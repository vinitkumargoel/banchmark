import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { Avatar } from "@/components/ui/Avatar";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

export default function FrameworksPage() {
  const frameworksRecord = useEntitiesStore((state) => state.frameworks);
  const controlsRecord = useEntitiesStore((state) => state.controls);
  const people = useEntitiesStore((state) => state.people);
  const frameworks = useMemo(() => Object.values(frameworksRecord), [frameworksRecord]);
  const controls = useMemo(() => Object.values(controlsRecord), [controlsRecord]);
  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader title="Frameworks" description="Track progress across the programs in scope." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {frameworks.map((framework) => {
          const frameworkControls = controls.filter((item) =>
            item.frameworkRequirements.some((requirement) => requirement.framework === framework.key),
          );
          const implemented = frameworkControls.filter((item) => item.status === "implemented").length;
          return (
            <Link key={framework.id} to={`/app/frameworks/${framework.key}`}>
              <Card className="grid gap-3 transition-colors hover:bg-[var(--bg-surface-2)]">
                <div className="flex items-center justify-between">
                  <div className="text-lg font-semibold">{framework.name}</div>
                  <span className="text-sm text-[var(--text-tertiary)]">{framework.version}</span>
                </div>
                <Progress value={(implemented / Math.max(frameworkControls.length, 1)) * 100} />
                <div className="grid grid-cols-2 gap-3 text-sm text-[var(--text-secondary)]">
                  <div><div className="label">Controls</div><div>{frameworkControls.length}</div></div>
                  <div><div className="label">Implemented</div><div>{implemented}</div></div>
                  <div><div className="label">Last assessment</div><div>{framework.lastAssessment.slice(0, 10)}</div></div>
                  <div><div className="label">Next audit</div><div>{framework.nextAudit.slice(0, 10)}</div></div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Avatar name={people[framework.ownerId]?.name ?? "Owner"} size={28} />
                  {people[framework.ownerId]?.name}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
