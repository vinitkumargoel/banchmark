// file: src/stores/useEntitiesStore.ts
import { create } from "zustand";
import type {
  ID,
  Control,
  Evidence,
  Risk,
  Vendor,
  Audit,
  Incident,
  Policy,
  Training,
  Task,
  Person,
  Framework,
  ActivityEvent,
  Comment,
  Notification,
  ControlStatus,
} from "../types";
import { controls as initialControls } from "../data/controls";
import { evidence as initialEvidence } from "../data/evidence";
import { risks as initialRisks } from "../data/risks";
import { vendors as initialVendors } from "../data/vendors";
import { audits as initialAudits } from "../data/audits";
import { incidents as initialIncidents } from "../data/incidents";
import { policies as initialPolicies } from "../data/policies";
import { trainings as initialTrainings } from "../data/trainings";
import { tasks as initialTasks } from "../data/tasks";
import { people as initialPeople } from "../data/people";
import { frameworks as initialFrameworks } from "../data/frameworks";
import { activityFeed } from "../data/activity";

let actSeq = 1000;
function createEvent(
  entityType: ActivityEvent["entityType"],
  entityId: ID,
  actorId: ID,
  action: string,
  description: string
): ActivityEvent {
  return {
    id: `ACT-${String(++actSeq).padStart(5, "0")}`,
    entityType,
    entityId,
    actorId,
    actorName: initialPeople.find((p) => p.id === actorId)?.name ?? "System",
    action,
    description,
    timestamp: new Date().toISOString(),
  };
}

const defaultNotifs: Notification[] = [
  { id: "NOT-00001", title: "Evidence expiring", description: "25 evidence items expire in the next 30 days", timestamp: new Date().toISOString(), read: false, entityType: "evidence" },
  { id: "NOT-00002", title: "Audit milestone", description: "SOC 2 Type II 2026 fieldwork phase started", timestamp: new Date().toISOString(), read: false, entityType: "audit", entityId: "AUD-00001" },
  { id: "NOT-00003", title: "Policy review needed", description: "Access Control Policy is due for annual review", timestamp: new Date().toISOString(), read: true, entityType: "policy", entityId: "POL-00003" },
  { id: "NOT-00004", title: "Risk accepted", description: "Risk RSK-00003 accepted by Sarah Chen", timestamp: new Date().toISOString(), read: true, entityType: "risk" },
];

interface EntitiesState {
  controls: Control[];
  evidence: Evidence[];
  risks: Risk[];
  vendors: Vendor[];
  audits: Audit[];
  incidents: Incident[];
  policies: Policy[];
  trainings: Training[];
  tasks: Task[];
  people: Person[];
  frameworks: Framework[];
  activity: ActivityEvent[];
  notifications: Notification[];
  updateControlStatus: (id: ID, status: ControlStatus, actorId: ID) => void;
  updateControlOwner: (id: ID, ownerId: ID, actorId: ID) => void;
  updateRiskStatus: (id: ID, status: string, actorId: ID) => void;
  updateTaskStatus: (id: ID, status: string, actorId: ID) => void;
  addComment: (entityType: string, entityId: ID, comment: Comment) => void;
  addEvidenceRequestStatus: (auditId: ID, reqId: ID, status: string, actorId: ID) => void;
  bulkUpdateControls: (ids: ID[], update: Partial<Control>, actorId: ID) => void;
  createRisk: (risk: Risk) => void;
  createControl: (control: Control) => void;
  markNotificationRead: (id: ID) => void;
  markAllNotificationsRead: () => void;
  appendActivity: (event: ActivityEvent) => void;
}

export const useEntitiesStore = create<EntitiesState>((set) => ({
  controls: initialControls,
  evidence: initialEvidence,
  risks: initialRisks,
  vendors: initialVendors,
  audits: initialAudits,
  incidents: initialIncidents,
  policies: initialPolicies,
  trainings: initialTrainings,
  tasks: initialTasks,
  people: initialPeople,
  frameworks: initialFrameworks,
  activity: activityFeed,
  notifications: defaultNotifs,

  updateControlStatus: (id, status, actorId) => set((s) => {
    const ev = createEvent("control", id, actorId, "status_change", `Changed status to ${status}`);
    return { controls: s.controls.map((c) => c.id === id ? { ...c, status, updatedAt: new Date().toISOString(), activity: [...c.activity, ev] } : c), activity: [ev, ...s.activity] };
  }),

  updateControlOwner: (id, ownerId, actorId) => set((s) => {
    const owner = s.people.find((p) => p.id === ownerId);
    const ev = createEvent("control", id, actorId, "owner_change", `Assigned to ${owner?.name ?? ownerId}`);
    return { controls: s.controls.map((c) => c.id === id ? { ...c, ownerId, updatedAt: new Date().toISOString(), activity: [...c.activity, ev] } : c), activity: [ev, ...s.activity] };
  }),

  updateRiskStatus: (id, status, actorId) => set((s) => {
    const ev = createEvent("risk", id, actorId, "status_change", `Changed risk status to ${status}`);
    return { risks: s.risks.map((r) => r.id === id ? { ...r, status: status as Risk["status"], updatedAt: new Date().toISOString(), activity: [...r.activity, ev] } : r), activity: [ev, ...s.activity] };
  }),

  updateTaskStatus: (id, status, actorId) => set((s) => {
    const ev = createEvent("task", id, actorId, "status_change", `Moved task to ${status}`);
    return { tasks: s.tasks.map((t) => t.id === id ? { ...t, status: status as Task["status"], updatedAt: new Date().toISOString(), activity: [...t.activity, ev] } : t), activity: [ev, ...s.activity] };
  }),

  addComment: (entityType, entityId, comment) => set((s) => {
    const actor = s.people.find((p) => p.id === comment.authorId);
    const ev = createEvent(entityType as ActivityEvent["entityType"], entityId, comment.authorId, "comment", `${actor?.name ?? "Someone"} added a comment`);
    const updateComments = <T extends { id: string; comments: Comment[]; activity: ActivityEvent[] }>(arr: T[]): T[] =>
      arr.map((item) => item.id === entityId ? { ...item, comments: [...item.comments, comment], activity: [...item.activity, ev] } : item) as T[];
    return { controls: updateComments(s.controls), risks: updateComments(s.risks), incidents: updateComments(s.incidents), activity: [ev, ...s.activity] };
  }),

  addEvidenceRequestStatus: (auditId, reqId, status, actorId) => set((s) => {
    const ev = createEvent("audit", auditId, actorId, "evidence_update", `Evidence request updated to ${status}`);
    return { audits: s.audits.map((a) => a.id === auditId ? { ...a, evidenceRequests: a.evidenceRequests.map((er) => er.id === reqId ? { ...er, status: status as "requested" | "provided" | "accepted" | "rejected" } : er), activity: [...a.activity, ev] } : a), activity: [ev, ...s.activity] };
  }),

  bulkUpdateControls: (ids, update, actorId) => set((s) => {
    const ev = createEvent("control", ids[0] ?? "", actorId, "bulk_update", `Bulk updated ${ids.length} controls`);
    return { controls: s.controls.map((c) => ids.includes(c.id) ? { ...c, ...update, updatedAt: new Date().toISOString(), activity: [...c.activity, ev] } : c), activity: [ev, ...s.activity] };
  }),

  createRisk: (risk) => set((s) => {
    const ev = createEvent("risk", risk.id, risk.createdBy, "created", "Risk created");
    return { risks: [risk, ...s.risks], activity: [ev, ...s.activity] };
  }),

  createControl: (control) => set((s) => {
    const ev = createEvent("control", control.id, control.createdBy, "created", "Control created");
    return { controls: [control, ...s.controls], activity: [ev, ...s.activity] };
  }),

  markNotificationRead: (id) => set((s) => ({ notifications: s.notifications.map((n) => n.id === id ? { ...n, read: true } : n) })),
  markAllNotificationsRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
  appendActivity: (event) => set((s) => ({ activity: [event, ...s.activity] })),
}));
