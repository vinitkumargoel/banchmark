import { useMemo, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Drawer, Tabs, Combobox, Input, Button, Badge } from "../../components/ui";
import { FrameworkChips, StatusBadge } from "../../components/grc";
import { useEntitiesStore, useUiStore } from "../../stores";

interface ControlDrawerProps {
  controlId: string | null;
  onClose: () => void;
}

export function ControlDrawer({ controlId, onClose }: ControlDrawerProps) {
  const [tab, setTab] = useState("overview");
  const [draftComment, setDraftComment] = useState("");
  const [mentions, setMentions] = useState<string[]>([]);
  const controls = useEntitiesStore((state) => state.controls);
  const people = useEntitiesStore((state) => state.people);
  const updateOwner = useEntitiesStore((state) => state.updateControlOwner);
  const updateNextReview = useEntitiesStore((state) => state.updateControlNextReview);
  const control = controlId ? controls[controlId] : null;
  const personOptions = Object.values(people).map((person) => ({ id: person.id, label: person.name }));
  const owner = control ? people[control.ownerId] : null;
  const commentTokens = useMemo(() => mentions.map((id) => people[id]?.name).filter(Boolean) as string[], [mentions, people]);

  if (!control) {
    return null;
  }

  return (
    <Drawer open={Boolean(controlId)} title={`${control.code} · ${control.name}`} onClose={onClose}>
      <div className="mb-3 flex items-center gap-2">
        <StatusBadge status={control.status} />
        <Badge>{owner?.name ?? "Unknown owner"}</Badge>
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { key: "overview", label: "Overview" },
          { key: "evidence", label: "Evidence" },
          { key: "mappings", label: "Mappings" },
          { key: "activity", label: "Activity" },
          { key: "comments", label: "Comments" }
        ]}
      />
      {tab === "overview" ? (
        <section className="mt-3 space-y-3 text-sm">
          <div>
            <div className="label">Description</div>
            <p>{control.description}</p>
          </div>
          <div>
            <div className="label">Implementation guidance</div>
            <p>{control.implementationGuidance}</p>
          </div>
          <div>
            <div className="label">Test procedure</div>
            <p>{control.testProcedure}</p>
          </div>
          <div>
            <div className="label">Owner</div>
            <Combobox
              value={control.ownerId}
              options={personOptions}
              onSelect={(id) => updateOwner(control.id, id, "PER-001")}
              placeholder="Select owner"
            />
          </div>
          <div>
            <div className="label">Next review date</div>
            <Input
              type="date"
              value={control.nextReviewAt.slice(0, 10)}
              onChange={(event) => updateNextReview(control.id, new Date(event.target.value).toISOString(), "PER-001")}
            />
          </div>
        </section>
      ) : null}
      {tab === "evidence" ? (
        <section className="mt-3 space-y-2">
          {control.evidenceIds.map((id) => (
            <div key={id} className="rounded-[6px] border border-[var(--border-subtle)] p-2 text-sm">
              <div>{id}</div>
              <div className="text-xs text-[var(--text-secondary)]">Linked evidence item</div>
            </div>
          ))}
        </section>
      ) : null}
      {tab === "mappings" ? (
        <section className="mt-3">
          <FrameworkChips values={control.frameworkRequirements.map((item) => `${item.framework}:${item.requirement}`)} />
        </section>
      ) : null}
      {tab === "activity" ? (
        <section className="mt-3 space-y-2">
          {control.activity.slice(0, 20).map((event) => (
            <div key={event.id} className="rounded-[6px] border border-[var(--border-subtle)] p-2 text-sm">
              <div>{event.action}</div>
              <div className="text-xs text-[var(--text-secondary)]">{formatDistanceToNow(new Date(event.at), { addSuffix: true })}</div>
            </div>
          ))}
        </section>
      ) : null}
      {tab === "comments" ? (
        <section className="mt-3 space-y-3">
          <div className="flex flex-wrap gap-1">
            {commentTokens.map((token) => (
              <Badge key={token} tone="info">
                @{token}
              </Badge>
            ))}
          </div>
          <Combobox
            value=""
            placeholder="Mention a teammate"
            options={personOptions}
            onSelect={(id) => setMentions((prev) => Array.from(new Set([...prev, id])))}
          />
          <textarea
            value={draftComment}
            onChange={(event) => setDraftComment(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && draftComment.trim()) {
                event.preventDefault();
                useUiStore.getState().addToast({
                  title: "Comment posted",
                  message: `Posted comment on ${control.code}`,
                  variant: "success"
                });
                setDraftComment("");
              }
            }}
            className="min-h-24 w-full rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-2 text-sm"
            placeholder="Write a comment and press Enter to submit"
          />
          <Button
            onClick={() => {
              useUiStore.getState().addToast({
                title: "Comment posted",
                message: `Posted comment on ${control.code}`,
                variant: "success"
              });
              setDraftComment("");
            }}
          >
            Post comment
          </Button>
        </section>
      ) : null}
    </Drawer>
  );
}
