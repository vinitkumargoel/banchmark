import { useMemo, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Combobox } from "@/components/ui/Combobox";
import { Drawer } from "@/components/ui/Drawer";
import { Input } from "@/components/ui/Input";
import { Tabs } from "@/components/ui/Tabs";
import { Textarea } from "@/components/ui/Textarea";
import { ActivityFeed } from "@/pages/shared/ActivityFeed";
import { useEntitiesStore } from "@/stores/entities-store";
import { selectCurrentUser } from "@/stores/entities-selectors";

export function ControlDrawer({ controlId, onClose }: { controlId: string | undefined; onClose: () => void }) {
  const control = useEntitiesStore((state) => (controlId ? state.controls[controlId] : undefined));
  const people = useEntitiesStore((state) => state.people);
  const evidence = useEntitiesStore((state) => state.evidence);
  const currentUser = useEntitiesStore(selectCurrentUser);
  const updateOwner = useEntitiesStore((state) => state.updateControlOwner);
  const updateReview = useEntitiesStore((state) => state.updateControlNextReview);
  const appendComment = useEntitiesStore((state) => state.appendControlComment);
  const [tab, setTab] = useState("overview");
  const [comment, setComment] = useState("");

  const linkedEvidence = useMemo(
    () => Object.values(evidence).filter((item) => control?.evidenceIds.includes(item.id)),
    [control?.evidenceIds, evidence],
  );

  if (!control) return null;

  return (
    <Drawer open={Boolean(control)} onClose={onClose} title={control.title}>
      <div className="mb-4 flex items-center gap-3">
        <span className="mono text-sm">{control.id}</span>
        <Badge value={control.status} />
        <Avatar name={people[control.ownerId]?.name ?? "Owner"} size={28} />
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { label: "Overview", value: "overview" },
          { label: "Evidence", value: "evidence" },
          { label: "Mappings", value: "mappings" },
          { label: "Activity", value: "activity" },
          { label: "Comments", value: "comments" },
        ]}
      />
      {tab === "overview" ? (
        <div className="mt-4 grid gap-4">
          <CardRow label="Description" value={control.description} />
          <CardRow label="Implementation guidance" value={control.implementationGuidance} />
          <CardRow label="Test procedure" value={control.testProcedure} />
          <div className="grid gap-2">
            <div className="label">Owner</div>
            <Combobox
              value={control.ownerId}
              onChange={(value) => updateOwner(control.id, value, currentUser?.id ?? "per-0001")}
              options={Object.values(people).map((person) => ({ label: person.name, value: person.id }))}
            />
          </div>
          <div className="grid gap-2">
            <div className="label">Next review</div>
            <Input type="date" defaultValue={control.nextReview.slice(0, 10)} onChange={(event) => updateReview(control.id, `${event.target.value}T12:00:00Z`, currentUser?.id ?? "per-0001")} />
          </div>
        </div>
      ) : null}
      {tab === "evidence" ? (
        <div className="mt-4 grid gap-2">
          {linkedEvidence.map((item) => (
            <div key={item.id} className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-medium">{item.name}</div>
                <Badge value={item.status} />
              </div>
              <div className="text-sm text-[var(--text-secondary)]">{item.source}</div>
            </div>
          ))}
        </div>
      ) : null}
      {tab === "mappings" ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {control.frameworkRequirements.map((mapping) => <Badge key={`${mapping.framework}-${mapping.code}`} value={`${mapping.framework.toUpperCase()} ${mapping.code}`} tone="info" />)}
        </div>
      ) : null}
      {tab === "activity" ? <div className="mt-4"><ActivityFeed items={control.activity} /></div> : null}
      {tab === "comments" ? (
        <div className="mt-4 grid gap-3">
          {control.comments.map((item) => (
            <div key={item.id} className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2">
              <div className="text-sm font-medium">{people[item.authorId]?.name}</div>
              <div className="text-sm text-[var(--text-secondary)]">{item.body}</div>
            </div>
          ))}
          <Textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a comment and mention a teammate with @name" />
          <div className="flex justify-end">
            <Button
              onClick={() => {
                appendComment(
                  control.id,
                  {
                    id: `comment-${Date.now()}`,
                    authorId: currentUser?.id ?? "per-0001",
                    body: comment,
                    mentions: [],
                    replies: [],
                    createdAt: new Date().toISOString(),
                  },
                  currentUser?.id ?? "per-0001",
                );
                setComment("");
              }}
            >
              Post comment
            </Button>
          </div>
        </div>
      ) : null}
      <div className="mt-4 flex justify-end">
        <Button tone="secondary" onClick={onClose}>Close</Button>
      </div>
    </Drawer>
  );
}

function CardRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 rounded-[var(--radius-control)] border border-[var(--border-subtle)] p-3">
      <div className="label">{label}</div>
      <div className="text-sm text-[var(--text-secondary)]">{value}</div>
    </div>
  );
}
