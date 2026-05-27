import { useState, useMemo } from "react";
import { Drawer } from "../../components/ui/Drawer";
import { Tabs, TabPanel } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { StatusDot } from "../../components/ui/StatusDot";
import { Combobox } from "../../components/ui/Combobox";
import { Button } from "../../components/ui/Button";
import { Textarea } from "../../components/ui/Textarea";
import { useEntitiesStore, usePeople, useEvidence } from "../../stores/entities-store";
import { getStatusColor, type ControlStatus } from "../../types";
import { format } from "date-fns";
import { Clock, FileText, Link, Activity, MessageSquare, Send } from "lucide-react";

interface ControlDetailDrawerProps {
  controlId: string | null;
  onClose: () => void;
}

const statusLabels: Record<ControlStatus, string> = {
  not_started: "Not Started", in_progress: "In Progress", implemented: "Implemented", needs_review: "Needs Review", failing: "Failing",
};

export function ControlDetailDrawer({ controlId, onClose }: ControlDetailDrawerProps) {
  const control = useEntitiesStore((s) => controlId ? s.controls[controlId] : undefined);
  const peopleRecord = usePeople();
  const evidenceRecord = useEvidence();
  const { updateControl, appendActivity } = useEntitiesStore();
  const [activeTab, setActiveTab] = useState("overview");
  const [commentText, setCommentText] = useState("");

  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);
  const evidence = useMemo(() => Object.values(evidenceRecord), [evidenceRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const personOptions = people.map((p) => ({ value: p.id, label: `${p.name} — ${p.role}` }));

  if (!control) return null;

  const handleOwnerChange = (newOwnerId: string) => {
    const oldOwner = personMap[control.ownerId];
    const newOwner = personMap[newOwnerId];
    updateControl(control.id, { ownerId: newOwnerId });
    appendActivity({ actorId: "p01", action: "changed owner of", entityId: control.id, entityType: "control", entityName: control.name, details: `Owner changed from ${oldOwner} to ${newOwner}` });
  };

  const handleNextReviewChange = (date: string) => {
    updateControl(control.id, { nextReview: new Date(date).toISOString() });
    appendActivity({ actorId: "p01", action: "updated next review date for", entityId: control.id, entityType: "control", entityName: control.name, details: `Next review set to ${date}` });
  };

  const handleSubmitComment = () => {
    if (!commentText.trim()) return;
    setCommentText("");
    appendActivity({ actorId: "p01", action: "commented on", entityId: control.id, entityType: "control", entityName: control.name, details: commentText.trim() });
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <Clock className="w-3.5 h-3.5" /> },
    { id: "evidence", label: "Evidence", icon: <FileText className="w-3.5 h-3.5" /> },
    { id: "mappings", label: "Mappings", icon: <Link className="w-3.5 h-3.5" /> },
    { id: "activity", label: "Activity", icon: <Activity className="w-3.5 h-3.5" /> },
    { id: "comments", label: "Comments", icon: <MessageSquare className="w-3.5 h-3.5" /> },
  ];

  const linkedEvidence = evidence.filter((ev) => control.evidenceIds.includes(ev.id));

  return (
    <Drawer open={!!controlId} onClose={onClose} title={`${control.id} — ${control.name}`} width={600}>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Badge variant={getStatusColor(control.status)}><StatusDot color={getStatusColor(control.status)} />{statusLabels[control.status]}</Badge>
          <div className="flex items-center gap-2"><Avatar name={personMap[control.ownerId] ?? "Unknown"} size="sm" /><span className="text-sm text-[var(--text-secondary)]">{personMap[control.ownerId] ?? "Unknown"}</span></div>
        </div>
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        {activeTab === "overview" && (
          <TabPanel>
            <div className="space-y-4">
              <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Description</h4><p className="text-sm text-[var(--text-primary)]">{control.description}</p></div>
              <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Implementation Guidance</h4><p className="text-sm text-[var(--text-secondary)]">{control.implementationGuidance}</p></div>
              <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Test Procedure</h4><p className="text-sm text-[var(--text-secondary)]">{control.testProcedure}</p></div>
              <div className="grid grid-cols-2 gap-4">
                <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Owner</h4><Combobox options={personOptions} value={control.ownerId} onChange={handleOwnerChange} placeholder="Select owner…" /></div>
                <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Review Cadence</h4><p className="text-sm text-[var(--text-primary)] capitalize">{control.reviewCadence}</p></div>
                <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Last Reviewed</h4><p className="text-sm text-[var(--text-primary)]">{format(new Date(control.lastReviewed), "MMM d, yyyy")}</p></div>
                <div><h4 className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em] mb-1">Next Review</h4><input type="date" value={new Date(control.nextReview).toISOString().split("T")[0]} onChange={(e) => handleNextReviewChange(e.target.value)} className="h-8 px-3 text-sm rounded-[var(--radius-input)] bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-2 focus:outline-[var(--focus-ring)]" /></div>
              </div>
            </div>
          </TabPanel>
        )}
        {activeTab === "evidence" && (
          <TabPanel>
            <div className="space-y-2">
              {linkedEvidence.length === 0 ? <p className="text-sm text-[var(--text-tertiary)] py-8 text-center">No evidence linked to this control</p> : linkedEvidence.map((ev) => (
                <div key={ev.id} className="flex items-center gap-3 p-3 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <FileText className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" />
                  <div className="flex-1 min-w-0"><p className="text-sm font-medium text-[var(--text-primary)] truncate">{ev.name}</p><p className="text-xs text-[var(--text-tertiary)]">{ev.type} · Last collected: {format(new Date(ev.lastCollected), "MMM d")}</p></div>
                  <Badge variant={ev.status === "current" ? "success" : ev.status === "expiring_soon" ? "warning" : "danger"}>{ev.status}</Badge>
                </div>
              ))}
              <Button variant="secondary" size="sm" className="mt-2">Add evidence</Button>
            </div>
          </TabPanel>
        )}
        {activeTab === "mappings" && (
          <TabPanel>
            <div className="space-y-3">{control.frameworkRequirements.map((req) => <div key={`${req.frameworkKey}-${req.sectionId}`}><Badge variant="outline">{req.frameworkKey.toUpperCase()} · {req.sectionId}</Badge></div>)}</div>
          </TabPanel>
        )}
        {activeTab === "activity" && (
          <TabPanel>
            <div className="space-y-0 relative">
              <div className="absolute left-3 top-0 bottom-0 w-px bg-[var(--border-subtle)]" />
              {control.activity.length === 0 ? <p className="text-sm text-[var(--text-tertiary)] py-8 text-center">No activity yet</p> : control.activity.map((event) => (
                <div key={event.id} className="relative pl-8 py-3">
                  <div className="absolute left-2 top-4 w-2 h-2 rounded-full bg-[var(--accent)] border-2 border-[var(--bg-surface)]" />
                  <p className="text-sm text-[var(--text-primary)]"><span className="font-medium">{personMap[event.actorId] ?? "System"}</span> {event.action} <span className="font-medium">{event.entityName}</span></p>
                  {event.details && <p className="text-xs text-[var(--text-secondary)] mt-0.5">{event.details}</p>}
                  <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{format(new Date(event.timestamp), "MMM d, yyyy 'at' h:mm a")}</p>
                </div>
              ))}
            </div>
          </TabPanel>
        )}
        {activeTab === "comments" && (
          <TabPanel>
            <div className="space-y-4">
              <Textarea value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Add a comment… Use @ to mention someone" rows={3} />
              <div className="flex justify-end"><Button size="sm" onClick={handleSubmitComment} disabled={!commentText.trim()} icon={<Send className="w-3.5 h-3.5" />}>Comment</Button></div>
            </div>
          </TabPanel>
        )}
      </div>
    </Drawer>
  );
}
