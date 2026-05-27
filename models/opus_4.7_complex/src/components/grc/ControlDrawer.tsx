// file: src/components/grc/ControlDrawer.tsx
import { useMemo, useState } from "react";
import { FileText, Plus } from "lucide-react";
import { Drawer, Tabs, Combobox, Avatar, Badge, type ComboboxOption } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useTrackRecent } from "@/hooks/useTrackRecent";
import { useToast } from "@/stores/toastStore";
import { controlStatusMeta, evidenceStatusMeta } from "@/lib/status";
import { FRAMEWORK_LABEL } from "@/lib/frameworkMeta";
import { formatDate } from "@/lib/format";
import type { FrameworkKey } from "@/types/enums";
import { StatusBadge } from "./StatusBadge";
import { ActivityTimeline } from "./ActivityTimeline";
import { CommentsThread } from "./CommentsThread";

const TABS = [
  { value: "overview", label: "Overview" },
  { value: "evidence", label: "Evidence" },
  { value: "mappings", label: "Mappings" },
  { value: "activity", label: "Activity" },
  { value: "comments", label: "Comments" },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="overline text-tertiary">{label}</p>
      <div className="text-[13px] text-secondary">{children}</div>
    </div>
  );
}

export function ControlDrawer({ controlId, onClose }: { controlId: string | null; onClose: () => void }) {
  const [tab, setTab] = useState("overview");
  const control = useEntitiesStore((s) => s.controls.find((c) => c.id === controlId));
  const evidence = useEntitiesStore((s) => s.evidence);
  const people = useEntitiesStore((s) => s.people);
  const setOwner = useEntitiesStore((s) => s.setControlOwner);
  const setNextReview = useEntitiesStore((s) => s.setControlNextReview);
  const addComment = useEntitiesStore((s) => s.addControlComment);
  const peopleMap = usePeopleMap();
  const toast = useToast();
  useTrackRecent(control ? { type: "control", id: control.id, label: control.code, title: control.name } : null);

  const ownerOptions: ComboboxOption[] = useMemo(
    () => people.map((p) => ({ value: p.id, label: p.name, description: p.title, icon: <Avatar name={p.name} size="xs" decorative /> })),
    [people],
  );
  const linkedEvidence = useMemo(
    () => (control ? evidence.filter((e) => control.evidenceIds.includes(e.id)) : []),
    [control, evidence],
  );
  const byFramework = useMemo(() => {
    const map = new Map<FrameworkKey, string[]>();
    for (const r of control?.frameworkRequirements ?? []) map.set(r.framework, [...(map.get(r.framework) ?? []), r.requirementId]);
    return [...map.entries()];
  }, [control]);

  const owner = control ? peopleMap.get(control.ownerId) : undefined;

  return (
    <Drawer
      open={control != null}
      onClose={onClose}
      width={580}
      title={control?.code}
      headerAccessory={
        control && (
          <span className="flex items-center gap-2">
            <StatusBadge meta={controlStatusMeta(control.status)} />
            {owner && <Avatar name={owner.name} size="xs" decorative />}
          </span>
        )
      }
    >
      {control && (
        <div className="flex h-full flex-col">
          <div className="px-4 pt-3">
            <h3 className="text-sm font-semibold text-primary">{control.name}</h3>
            <div className="mt-3"><Tabs items={TABS} value={tab} onChange={setTab} /></div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {tab === "overview" && (
              <div className="space-y-4">
                <Field label="Description">{control.description}</Field>
                <Field label="Implementation guidance">{control.implementationGuidance}</Field>
                <Field label="Test procedure">{control.testProcedure}</Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Owner">
                    <Combobox ariaLabel="Control owner" value={control.ownerId} options={ownerOptions} onChange={(v) => setOwner(control.id, v)} />
                  </Field>
                  <Field label="Review cadence">{control.reviewCadenceDays} days</Field>
                  <Field label="Last reviewed">{formatDate(control.lastReviewed)}</Field>
                  <Field label="Next review">
                    <input
                      type="date"
                      value={control.nextReview ? control.nextReview.slice(0, 10) : ""}
                      onChange={(e) => e.target.value && setNextReview(control.id, new Date(e.target.value).toISOString())}
                      className="h-8 w-full rounded-control border border-default bg-surface px-2 text-[13px] text-primary"
                    />
                  </Field>
                </div>
              </div>
            )}
            {tab === "evidence" && (
              <div className="space-y-2">
                <button type="button" onClick={() => toast.info("Add evidence", "Evidence collection isn't wired in this demo.")} className="inline-flex items-center gap-1.5 rounded-control border border-default bg-surface px-2.5 py-1.5 text-[13px] font-medium text-primary hover:bg-surface-2">
                  <Plus className="size-3.5" /> Add evidence
                </button>
                {linkedEvidence.length === 0 && <p className="pt-2 text-[13px] text-tertiary">No evidence linked to this control.</p>}
                {linkedEvidence.map((e) => (
                  <div key={e.id} className="flex items-center gap-3 rounded-control border border-subtle p-2.5">
                    <FileText className="size-4 shrink-0 text-tertiary" aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-primary">{e.name}</p>
                      <p className="text-[11px] text-tertiary">Next due {formatDate(e.nextDue)}</p>
                    </div>
                    <Badge tone={evidenceStatusMeta(e.status).badge}>{evidenceStatusMeta(e.status).label}</Badge>
                  </div>
                ))}
              </div>
            )}
            {tab === "mappings" && (
              <div className="space-y-3">
                {byFramework.map(([fw, reqs]) => (
                  <div key={fw}>
                    <p className="text-[13px] font-medium text-primary">{FRAMEWORK_LABEL[fw].name}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {reqs.map((r) => <span key={r} className="rounded-chip border border-subtle bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-secondary">{r}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {tab === "activity" && <ActivityTimeline events={control.activity} peopleMap={peopleMap} />}
            {tab === "comments" && (
              <CommentsThread comments={control.comments} people={people} peopleMap={peopleMap} onSubmit={(body, mentions) => addComment(control.id, body, mentions)} />
            )}
          </div>
        </div>
      )}
    </Drawer>
  );
}
