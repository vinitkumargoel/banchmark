// file: src/components/grc/ControlDrawerTabs.tsx
import { useState, useCallback } from "react";
import { format } from "date-fns";
import { FileText } from "lucide-react";
import { Tabs } from "../ui/Tabs";
import { Badge } from "../ui/Badge";
import { Avatar } from "../ui/Avatar";
import { Combobox } from "../ui/Combobox";
import { Textarea } from "../ui/Textarea";
import type { Control, ID } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";

interface Props {
  control: Control;
}

export function ControlDrawerTabs({ control }: Props) {
  const [activeTab, setActiveTab] = useState("overview");
  const updateControlOwner = useEntitiesStore((s) => s.updateControlOwner);
  const addComment = useEntitiesStore((s) => s.addComment);
  const people = useEntitiesStore((s) => s.people);
  const evidence = useEntitiesStore((s) => s.evidence);

  const [commentText, setCommentText] = useState("");
  const [showMention, setShowMention] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [mentions, setMentions] = useState<ID[]>([]);
  const currentUser = people.find((p) => p.isCurrentUser);

  const linkedEvidence = evidence.filter((e) => e.controlIds.includes(control.id));

  const handleCommentKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "@") { setShowMention(true); setMentionQuery(""); }
      else if (e.key === "Enter" && !e.shiftKey && !showMention) {
        e.preventDefault();
        if (commentText.trim()) {
          addComment("control", control.id, {
            id: `CMT-${Date.now()}`, authorId: "P-00001", body: commentText,
            timestamp: new Date().toISOString(), parentId: null, mentions,
          });
          setCommentText(""); setMentions([]);
        }
      }
    },
    [commentText, showMention, mentions, control.id, addComment]
  );

  const mentionOptions = people
    .filter((p) => p.name.toLowerCase().includes(mentionQuery.toLowerCase()))
    .map((p) => ({ value: p.id, label: p.name }));

  return (
    <Tabs
      tabs={[
        { id: "overview", label: "Overview" },
        { id: "evidence", label: `Evidence (${linkedEvidence.length})` },
        { id: "mappings", label: "Mappings" },
        { id: "activity", label: "Activity" },
        { id: "comments", label: "Comments" },
      ]}
      activeTab={activeTab}
      onChange={setActiveTab}
    >
      {activeTab === "overview" && (
        <div className="space-y-4">
          <Section label="Description"><p className="text-[13px] text-text-secondary">{control.description}</p></Section>
          <Section label="Implementation Guidance"><p className="text-[13px] text-text-secondary">{control.implementationGuidance}</p></Section>
          <Section label="Test Procedure"><p className="text-[13px] text-text-secondary">{control.testProcedure}</p></Section>
          <Section label="Owner">
            <Combobox options={people.map((p) => ({ value: p.id, label: p.name }))} value={control.ownerId} onChange={(val) => updateControlOwner(control.id, val, "P-00001")} />
          </Section>
          <Section label="Review Cadence"><p className="text-[13px] text-text-secondary">Every {control.reviewCadenceDays} days</p></Section>
          <Section label="Next Review"><p className="text-[13px] text-text-secondary">{format(new Date(control.nextReview), "MMM d, yyyy")}</p></Section>
        </div>
      )}
      {activeTab === "evidence" && (
        <div className="space-y-2">
          {linkedEvidence.length === 0 ? (
            <p className="text-[13px] text-text-tertiary py-4">No evidence linked to this control.</p>
          ) : linkedEvidence.map((ev) => (
            <div key={ev.id} className="flex items-center gap-2 p-2 rounded border border-border-subtle hover:bg-bg-surface-2">
              <FileText className="h-4 w-4 text-text-tertiary" />
              <div className="flex-1 min-w-0">
                <div className="text-[13px] text-text-primary truncate">{ev.name}</div>
                <div className="text-[11px] text-text-tertiary">Next due: {format(new Date(ev.nextDue), "MMM d, yyyy")}</div>
              </div>
              <Badge variant={ev.status === "current" ? "success" : ev.status === "expiring_soon" ? "warning" : "danger"}>{ev.status.replace(/_/g, " ")}</Badge>
            </div>
          ))}
        </div>
      )}
      {activeTab === "mappings" && (
        <div className="space-y-3">
          {Object.entries(
            control.frameworkRequirements.reduce<Record<string, typeof control.frameworkRequirements>>((acc, fr) => {
              if (!acc[fr.frameworkKey]) acc[fr.frameworkKey] = [];
              acc[fr.frameworkKey]?.push(fr); return acc;
            }, {})
          ).map(([key, reqs]) => (
            <div key={key}>
              <div className="text-[13px] font-semibold text-text-primary mb-1 uppercase">{key}</div>
              <div className="flex flex-wrap gap-1">{reqs.map((r) => <Badge key={r.requirementId} variant="default">{r.requirementId}</Badge>)}</div>
            </div>
          ))}
        </div>
      )}
      {activeTab === "activity" && (
        <div className="space-y-3">
          {control.activity.length === 0 ? (
            <p className="text-[13px] text-text-tertiary">No activity recorded.</p>
          ) : (
            <div className="relative pl-6 border-l-2 border-border-subtle space-y-3">
              {control.activity.map((a) => (
                <div key={a.id} className="relative -left-[25px] flex items-start gap-2">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-border flex-shrink-0" />
                  <div>
                    <div className="text-[13px] text-text-primary">{a.description}</div>
                    <div className="text-[11px] text-text-tertiary">{a.actorName} · {format(new Date(a.timestamp), "MMM d, h:mm a")}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {activeTab === "comments" && (
        <div className="space-y-4">
          {control.comments.map((c) => {
            const author = people.find((p) => p.id === c.authorId);
            return (
              <div key={c.id} className="flex gap-2">
                {author && <Avatar name={author.name} size="sm" />}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-medium text-text-primary">{author?.name}</span>
                    <span className="text-[11px] text-text-tertiary">{format(new Date(c.timestamp), "MMM d, h:mm a")}</span>
                  </div>
                  <p className="text-[13px] text-text-secondary mt-0.5">{c.body}</p>
                </div>
              </div>
            );
          })}
          <div className="flex gap-2 items-start">
            {currentUser && <Avatar name={currentUser.name} size="sm" />}
            <div className="flex-1 relative">
              {showMention && (
                <div className="absolute bottom-full mb-1 w-full max-h-32 overflow-y-auto rounded border border-border bg-bg-surface shadow-overlay z-10">
                  {mentionOptions.filter((o) => o.label.toLowerCase().includes(mentionQuery.toLowerCase())).map((o) => (
                    <button key={o.value} className="w-full text-left px-2 py-1 text-[13px] hover:bg-bg-surface-2" onClick={() => { setMentions([...mentions, o.value]); setCommentText(commentText + `@${o.label} `); setShowMention(false); }}>
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
              <Textarea value={commentText} onChange={(e) => { setCommentText(e.target.value); if (showMention) { const atIdx = e.target.value.lastIndexOf("@"); if (atIdx >= 0) setMentionQuery(e.target.value.slice(atIdx + 1)); } }} onKeyDown={handleCommentKeyDown} placeholder="Add a comment… Type @ to mention" rows={2} />
            </div>
          </div>
        </div>
      )}
    </Tabs>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-1">{label}</div>
      {children}
    </div>
  );
}
