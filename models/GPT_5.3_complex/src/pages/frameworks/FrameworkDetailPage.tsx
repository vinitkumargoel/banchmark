import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Button, Card, Progress, Select } from "../../components/ui";
import { StatusBadge } from "../../components/grc";
import { useEntitiesStore } from "../../stores";
import { ControlDrawer } from "../controls/ControlDrawer";

export function FrameworkDetailPage() {
  const { key = "soc2" } = useParams();
  const frameworks = useEntitiesStore((state) => state.frameworks);
  const controlsMap = useEntitiesStore((state) => state.controls);
  const controls = useMemo(() => Object.values(controlsMap), [controlsMap]);
  const people = useEntitiesStore((state) => state.people);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [drawerControl, setDrawerControl] = useState<string | null>(null);
  const framework = Object.values(frameworks).find((item) => item.key === key) ?? Object.values(frameworks)[0];
  const rows = useMemo(
    () => controls.filter((control) => control.frameworkRequirements.some((mapping) => mapping.framework === framework?.key)),
    [controls, framework?.key]
  );
  const counts = {
    total: rows.length,
    implemented: rows.filter((item) => item.status === "implemented").length,
    progress: rows.filter((item) => item.status === "in_progress").length,
    review: rows.filter((item) => item.status === "needs_review").length,
    failing: rows.filter((item) => item.status === "failing").length,
    notStarted: rows.filter((item) => item.status === "not_started").length
  };
  if (!framework) return null;
  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold">{framework.name}</h1>
        <Select defaultValue={framework.version} className="w-36">
          <option>{framework.version}</option>
          <option>Previous</option>
        </Select>
        <Button variant="secondary">Export status report</Button>
      </header>
      <Card>
        <div className="grid gap-2 text-sm md:grid-cols-6">
          <div>Total {counts.total}</div>
          <div>Implemented {counts.implemented}</div>
          <div>In progress {counts.progress}</div>
          <div>Needs review {counts.review}</div>
          <div>Failing {counts.failing}</div>
          <div>Not started {counts.notStarted}</div>
        </div>
        <div className="mt-2">
          <Progress value={counts.total ? (counts.implemented / counts.total) * 100 : 0} />
        </div>
      </Card>
      <div className="space-y-2">
        {framework.sections.map((section) => {
          const open = openSections[section.id] ?? true;
          const sectionRows = rows.filter((control) =>
            control.frameworkRequirements.some((mapping) => mapping.requirement.startsWith(section.title))
          );
          return (
            <Card key={section.id}>
              <button type="button" className="mb-2 flex w-full items-center justify-between text-left" onClick={() => setOpenSections((prev) => ({ ...prev, [section.id]: !open }))}>
                <span className="font-semibold">{section.title}</span>
                <span className="text-xs text-[var(--text-secondary)]">{sectionRows.length} controls</span>
              </button>
              {open ? (
                <table className="w-full text-sm">
                  <tbody>
                    {sectionRows.slice(0, 10).map((control) => (
                      <tr key={control.id} className="border-t border-[var(--border-subtle)]">
                        <td className="py-2 tabular">{control.id}</td>
                        <td className="py-2">
                          <button type="button" onClick={() => setDrawerControl(control.id)} className="text-left hover:underline">
                            {control.name}
                          </button>
                        </td>
                        <td className="py-2">
                          <StatusBadge status={control.status} />
                        </td>
                        <td className="py-2">{people[control.ownerId]?.name ?? "Unknown"}</td>
                        <td className="py-2 tabular">{control.evidenceIds.length}</td>
                        <td className="py-2">{new Date(control.lastReviewedAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
            </Card>
          );
        })}
      </div>
      <ControlDrawer controlId={drawerControl} onClose={() => setDrawerControl(null)} />
    </div>
  );
}
