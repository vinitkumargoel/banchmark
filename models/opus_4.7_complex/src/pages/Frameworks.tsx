// file: src/pages/Frameworks.tsx
import { Link } from "react-router-dom";
import { Layers, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, Progress, Avatar } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { selectControlsByFramework } from "@/stores/selectors";
import { formatDate, pct } from "@/lib/format";

export default function Frameworks() {
  const frameworks = useEntitiesStore((s) => s.frameworks);
  const controls = useEntitiesStore((s) => s.controls);
  const peopleMap = usePeopleMap();

  return (
    <div>
      <PageHeader title="Frameworks" description="Compliance frameworks and their control coverage" />
      <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
        {frameworks.map((f) => {
          const fControls = selectControlsByFramework(controls, f.key);
          const implemented = fControls.filter((c) => c.status === "implemented").length;
          const percent = pct(implemented, fControls.length);
          const owner = peopleMap.get(f.ownerId);
          return (
            <Link key={f.key} to={`/app/frameworks/${f.key}`} className="group">
              <Card padded className="h-full transition-colors hover:border-strong">
                <div className="flex items-start justify-between">
                  <span className="grid size-9 place-items-center rounded-control bg-surface-2 text-secondary">
                    <Layers className="size-5" aria-hidden />
                  </span>
                  <ArrowUpRight className="size-4 text-tertiary opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </div>
                <div className="mt-3">
                  <p className="text-[15px] font-semibold text-primary">{f.name}</p>
                  <p className="text-[12px] text-tertiary">Version {f.version}</p>
                </div>
                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-secondary">{percent}% implemented</span>
                    <span className="tnum text-tertiary">{implemented}/{fControls.length}</span>
                  </div>
                  <Progress value={percent} tone={percent >= 80 ? "success" : percent >= 50 ? "info" : "warning"} aria-label={`${f.name} implementation`} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-subtle pt-3 text-[12px]">
                  <div>
                    <p className="overline text-tertiary">Last assessed</p>
                    <p className="tnum mt-0.5 text-secondary">{formatDate(f.lastAssessment)}</p>
                  </div>
                  <div>
                    <p className="overline text-tertiary">Next audit</p>
                    <p className="tnum mt-0.5 text-secondary">{formatDate(f.nextAudit)}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-[12px] text-secondary">
                  <Avatar name={owner?.name ?? "?"} size="xs" decorative />
                  {owner?.name ?? "Unassigned"}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
