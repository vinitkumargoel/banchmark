import { Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Progress, Card } from "../../components/ui";
import { PersonName } from "../../components/grc/PersonName";
import { frameworkLabel } from "../../components/grc/frameworkLabels";
import { DevErrorButton } from "../../components/layout/DevErrorButton";
import { useEntitiesStore } from "../../stores/entities";

export default function FrameworksPage() {
  const frameworks = useEntitiesStore(useShallow((state) => Object.values(state.frameworks)));
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  return (
    <div className="page">
      <DevErrorButton />
      <h1 className="page-title">Frameworks</h1>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {frameworks.map((framework) => {
          const mapped = controls.filter((control) => control.frameworkMappings.some((mapping) => mapping.frameworkKey === framework.key));
          const implemented = mapped.filter((control) => control.status === "implemented").length;
          return (
            <Link key={framework.key} to={`/app/frameworks/${framework.key}`}>
              <Card className="grid gap-3 hover:border-[var(--border-strong)]">
                <div><h2 className="font-semibold">{framework.name}</h2><p className="text-sm text-[var(--text-secondary)]">{framework.version}</p></div>
                <Progress value={(implemented / Math.max(1, mapped.length)) * 100} label={`${implemented} of ${mapped.length} implemented`} />
                <div className="grid grid-cols-2 gap-2 text-sm"><span>Last assessment</span><span>{new Date(framework.lastAssessment).toLocaleDateString()}</span><span>Next audit</span><span>{new Date(framework.nextAudit).toLocaleDateString()}</span><span>Owner</span><span><PersonName id={framework.ownerId} avatar={false} /></span></div>
              </Card>
            </Link>
          );
        })}
      </div>
      <p className="text-sm text-[var(--text-secondary)]">Available programs: {frameworks.map((framework) => frameworkLabel(framework.key)).join(", ")}</p>
    </div>
  );
}
