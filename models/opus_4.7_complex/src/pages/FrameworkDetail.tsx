// file: src/pages/FrameworkDetail.tsx
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ChevronRight, Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Select, Avatar, Button } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { ControlDrawer } from "@/components/grc/ControlDrawer";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useEntityDrawer } from "@/hooks/useEntityDrawer";
import { useToast } from "@/stores/toastStore";
import { selectControlsByFramework } from "@/stores/selectors";
import { controlStatusMeta } from "@/lib/status";
import { CONTROL_STATUS_ORDER, type FrameworkKey } from "@/types/enums";
import { formatDate } from "@/lib/format";
import NotFound from "./NotFound";

export default function FrameworkDetail() {
  const { key } = useParams<{ key: string }>();
  const framework = useEntitiesStore((s) => s.frameworks.find((f) => f.key === key));
  const controls = useEntitiesStore((s) => s.controls);
  const peopleMap = usePeopleMap();
  const drawer = useEntityDrawer();
  const toast = useToast();
  const [version, setVersion] = useState(framework?.version ?? "");
  const [open, setOpen] = useState<Set<string>>(new Set(framework ? [framework.sections[0]?.id ?? ""] : []));

  const controlById = useMemo(() => new Map(controls.map((c) => [c.id, c])), [controls]);
  const fControls = framework ? selectControlsByFramework(controls, framework.key as FrameworkKey) : [];
  const counts = useMemo(() => {
    const base: Record<string, number> = { implemented: 0, in_progress: 0, needs_review: 0, failing: 0, not_started: 0 };
    for (const c of fControls) base[c.status] = (base[c.status] ?? 0) + 1;
    return base;
  }, [fControls]);

  if (!framework) return <NotFound />;

  const stats = [{ label: "Total", value: fControls.length }, ...CONTROL_STATUS_ORDER.map((s) => ({ label: controlStatusMeta(s).label, value: counts[s] ?? 0 }))];
  const toggle = (id: string) => setOpen((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div>
      <PageHeader
        title={framework.name}
        description={framework.description}
        actions={
          <>
            <Select options={framework.versions.map((v) => ({ value: v, label: `v${v}` }))} value={version} onChange={(e) => setVersion(e.target.value)} className="w-32" />
            <Button variant="secondary" leftIcon={<Download className="size-3.5" />} onClick={() => toast.success("Report queued", "Your status report export will be emailed shortly.")}>Export status report</Button>
          </>
        }
      />
      <div className="space-y-5 p-4 sm:p-6">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="rounded-card border border-subtle bg-surface p-3">
              <p className="tnum text-xl font-semibold text-primary">{s.value}</p>
              <p className="mt-0.5 text-[11px] text-tertiary">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {framework.sections.map((section) => {
            const isOpen = open.has(section.id);
            const sectionControls = section.controlIds.map((id) => controlById.get(id)).filter((c): c is NonNullable<typeof c> => c != null);
            return (
              <div key={section.id} className="overflow-hidden rounded-card border border-subtle">
                <button type="button" onClick={() => toggle(section.id)} className="flex w-full items-center gap-2 bg-surface px-3 py-2.5 text-left hover:bg-surface-2">
                  <ChevronRight className={`size-4 shrink-0 text-tertiary transition-transform ${isOpen ? "rotate-90" : ""}`} aria-hidden />
                  <span className="font-mono text-[12px] text-tertiary">{section.code}</span>
                  <span className="text-[13px] font-medium text-primary">{section.name}</span>
                  <span className="tnum ml-auto rounded-chip bg-surface-2 px-1.5 text-[11px] text-tertiary">{sectionControls.length}</span>
                </button>
                {isOpen && (
                  <div className="divide-y divide-subtle border-t border-subtle">
                    {sectionControls.length === 0 && <p className="px-3 py-3 text-[13px] text-tertiary">No controls mapped to this section yet.</p>}
                    {sectionControls.map((c) => (
                      <button key={c.id} type="button" onClick={() => drawer.open("control", c.id)} className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-surface-2">
                        <span className="w-24 shrink-0 font-mono text-[12px] text-tertiary">{c.code}</span>
                        <span className="min-w-0 flex-1 truncate text-[13px] text-primary">{c.name}</span>
                        <StatusBadge meta={controlStatusMeta(c.status)} />
                        <Avatar name={peopleMap.get(c.ownerId)?.name ?? "?"} size="xs" decorative />
                        <span className="tnum hidden w-8 text-right text-[12px] text-tertiary sm:block">{c.evidenceIds.length}</span>
                        <span className="tnum hidden w-24 text-right text-[12px] text-tertiary md:block">{formatDate(c.lastReviewed)}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {drawer.drawer?.type === "control" && <ControlDrawer controlId={drawer.drawer.id} onClose={drawer.close} />}
    </div>
  );
}
