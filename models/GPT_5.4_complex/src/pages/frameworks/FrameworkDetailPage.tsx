import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Select } from "@/components/ui/Select";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";

export default function FrameworkDetailPage() {
  const { key = "" } = useParams();
  const navigate = useNavigate();
  const frameworks = useEntitiesStore((state) => state.frameworks);
  const people = useEntitiesStore((state) => state.people);
  const controls = Object.values(useEntitiesStore((state) => state.controls)).filter((item) =>
    item.frameworkRequirements.some((requirement) => requirement.framework === key),
  );
  const framework = useMemo(() => Object.values(frameworks).find((item) => item.key === key), [frameworks, key]);
  const [openSections, setOpenSections] = useState<string[]>(framework?.sections.map((item) => item.key) ?? []);
  if (!framework) return null;

  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader
        title={framework.name}
        actions={
          <div className="flex gap-2">
            <Select options={[{ label: framework.version, value: framework.version }]} defaultValue={framework.version} />
            <Button tone="secondary">Export status report</Button>
          </div>
        }
      />
      <div className="grid gap-4 md:grid-cols-5">
        {[
          ["Total", controls.length],
          ["Implemented", controls.filter((item) => item.status === "implemented").length],
          ["In progress", controls.filter((item) => item.status === "in_progress").length],
          ["Needs review", controls.filter((item) => item.status === "needs_review").length],
          ["Failing", controls.filter((item) => item.status === "failing").length],
        ].map(([label, value]) => <Card key={label}><div className="label">{label}</div><div className="mt-2 text-2xl font-semibold nums">{value}</div></Card>)}
      </div>
      {framework.sections.map((section) => {
        const sectionControls = controls.filter((control) =>
          control.frameworkRequirements.some((requirement) => requirement.sectionKey === section.key),
        );
        const open = openSections.includes(section.key);
        return (
          <Card key={section.key}>
            <button type="button" onClick={() => setOpenSections((state) => open ? state.filter((item) => item !== section.key) : [...state, section.key])} className="mb-3 flex w-full items-center justify-between text-left">
              <div>
                <div className="text-base font-semibold">{section.title}</div>
                <div className="text-sm text-[var(--text-secondary)]">{sectionControls.length} controls</div>
              </div>
              <Badge value={open ? "Expanded" : "Collapsed"} tone="info" />
            </button>
            {open ? (
              <div className="grid gap-2">
                {sectionControls.map((control) => (
                  <button key={control.id} type="button" onClick={() => navigate(`/app/controls?drawer=control:${control.id}`)} className="grid grid-cols-[1fr_0.8fr_0.5fr_0.8fr_0.8fr] items-center gap-3 rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2 text-left text-sm hover:bg-[var(--bg-surface-2)]">
                    <span className="font-medium">{control.id} · {control.title}</span>
                    <Badge value={control.status} />
                    <Avatar name={people[control.ownerId]?.name ?? "Owner"} size={24} />
                    <span className="text-[var(--text-secondary)]">{control.evidenceIds.length} evidence</span>
                    <span className="text-[var(--text-tertiary)]">{control.lastReviewed.slice(0, 10)}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </Card>
        );
      })}
    </div>
  );
}
