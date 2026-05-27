import { create } from "zustand";
import { buildSeedData } from "../data";
import { activity, iso, toRecord } from "../data/helpers";
import type {
  ActivityEvent, Audit, Comment, Control, ControlStatus, Evidence, ID, Incident,
  EntityType, Person, Policy, Risk, Task, TaskState, Training, Vendor,
} from "../types/domain";

const seed = buildSeedData();

type EntitiesState = {
  people: Record<ID, Person>;
  frameworks: Record<ID, (typeof seed.frameworks)[number]>;
  controls: Record<ID, Control>;
  evidence: Record<ID, Evidence>;
  risks: Record<ID, Risk>;
  vendors: Record<ID, Vendor>;
  audits: Record<ID, Audit>;
  incidents: Record<ID, Incident>;
  policies: Record<ID, Policy>;
  trainings: Record<ID, Training>;
  tasks: Record<ID, Task>;
  activity: ActivityEvent[];
  updateControlStatus: (id: ID, status: ControlStatus) => void;
  updateControlOwner: (id: ID, ownerId: ID) => void;
  updateControlNextReview: (id: ID, nextReview: string) => void;
  addControlComment: (id: ID, comment: Comment) => void;
  bulkMarkControls: (ids: ID[], status: ControlStatus) => void;
  createControl: (name: string, ownerId: ID) => void;
  createRisk: (risk: Pick<Risk, "title" | "ownerId" | "frameworkKey" | "likelihood" | "impact" | "treatment" | "treatmentPlan">) => void;
  updateRiskTreatment: (id: ID, treatmentPlan: string) => void;
  addRiskComment: (id: ID, comment: Comment) => void;
  moveTask: (id: ID, state: TaskState) => void;
  moveAuditEvidence: (auditId: ID, requestId: ID, status: "requested" | "provided" | "accepted" | "rejected") => void;
};

export const useEntitiesStore = create<EntitiesState>((set) => ({
  people: toRecord(seed.people),
  frameworks: toRecord(seed.frameworks),
  controls: toRecord(seed.controls),
  evidence: toRecord(seed.evidence),
  risks: toRecord(seed.risks),
  vendors: toRecord(seed.vendors),
  audits: toRecord(seed.audits),
  incidents: toRecord(seed.incidents),
  policies: toRecord(seed.policies),
  trainings: toRecord(seed.trainings),
  tasks: toRecord(seed.tasks),
  activity: seed.activity,
  updateControlStatus: (id, status) => set((state) => updateControl(state, id, { status }, "Status changed", `Status changed to ${status}`)),
  updateControlOwner: (id, ownerId) => set((state) => updateControl(state, id, { ownerId }, "Owner changed", `Owner changed to ${ownerId}`)),
  updateControlNextReview: (id, nextReview) => set((state) => updateControl(state, id, { nextReview }, "Review date changed", `Next review set to ${nextReview}`)),
  addControlComment: (id, comment) => set((state) => {
    const control = state.controls[id];
    if (!control) return state;
    const event = nextActivity(state.activity.length, id, "control", "Comment added", "A comment was added to the control.");
    return {
      controls: { ...state.controls, [id]: { ...control, comments: [...control.comments, comment], activity: [event, ...control.activity] } },
      activity: [event, ...state.activity],
    };
  }),
  bulkMarkControls: (ids, status) => set((state) => {
    const events: ActivityEvent[] = [];
    const controls = { ...state.controls };
    ids.forEach((controlId, index) => {
      const control = controls[controlId];
      if (!control) return;
      const event = nextActivity(state.activity.length + index, controlId, "control", "Bulk status changed", `Status changed to ${status}`);
      events.push(event);
      controls[controlId] = { ...control, status, updatedAt: iso(0), activity: [event, ...control.activity] };
    });
    return { controls, activity: [...events, ...state.activity] };
  }),
  createControl: (name, ownerId) => set((state) => {
    const newId = `CTL-${5200 + Object.keys(state.controls).length}`;
    const event = nextActivity(state.activity.length, newId, "control", "Control created", `${name} created.`);
    const first = Object.values(state.frameworks)[0];
    const control: Control = {
      id: newId, createdAt: iso(0), updatedAt: iso(0), createdBy: ownerId, activity: [event],
      entityType: "control", status: "not_started", name, description: "New control drafted from the controls library.",
      ownerId, frameworkMappings: [{ frameworkKey: "soc2", sectionId: first?.sections[0]?.id ?? "SOC2-1", requirementId: "CC1.1" }],
      evidenceIds: [], guidance: "Define operation evidence and cadence.", testProcedure: "Validate owner, evidence, and exception handling.",
      cadence: "Quarterly", lastReviewed: iso(-1), nextReview: iso(30), comments: [],
    };
    return { controls: { ...state.controls, [newId]: control }, activity: [event, ...state.activity] };
  }),
  createRisk: (risk) => set((state) => {
    const newId = `RSK-${400 + Object.keys(state.risks).length}`;
    const event = nextActivity(state.activity.length, newId, "risk", "Risk created", `${risk.title} created.`);
    const item: Risk = {
      id: newId, createdAt: iso(0), updatedAt: iso(0), createdBy: risk.ownerId, activity: [event], entityType: "risk",
      status: "identified", title: risk.title, ownerId: risk.ownerId, frameworkKey: risk.frameworkKey,
      likelihood: risk.likelihood, impact: risk.impact, residualScore: Math.max(1, risk.likelihood * risk.impact - 2),
      treatment: risk.treatment, treatmentPlan: risk.treatmentPlan, linkedControlIds: [], actions: [], nextReview: iso(30), comments: [],
    };
    return { risks: { ...state.risks, [newId]: item }, activity: [event, ...state.activity] };
  }),
  updateRiskTreatment: (id, treatmentPlan) => set((state) => {
    const risk = state.risks[id];
    if (!risk) return state;
    const event = nextActivity(state.activity.length, id, "risk", "Treatment changed", "Treatment plan updated.");
    return { risks: { ...state.risks, [id]: { ...risk, treatmentPlan, activity: [event, ...risk.activity] } }, activity: [event, ...state.activity] };
  }),
  addRiskComment: (id, comment) => set((state) => {
    const risk = state.risks[id];
    if (!risk) return state;
    const event = nextActivity(state.activity.length, id, "risk", "Comment added", "A comment was added to the risk.");
    return { risks: { ...state.risks, [id]: { ...risk, comments: [...risk.comments, comment], activity: [event, ...risk.activity] } }, activity: [event, ...state.activity] };
  }),
  moveTask: (id, taskState) => set((state) => {
    const task = state.tasks[id];
    if (!task) return state;
    const event = nextActivity(state.activity.length, id, "task", "Task moved", `Task moved to ${taskState}.`);
    return { tasks: { ...state.tasks, [id]: { ...task, state: taskState, activity: [event, ...task.activity] } }, activity: [event, ...state.activity] };
  }),
  moveAuditEvidence: (auditId, requestId, status) => set((state) => {
    const audit = state.audits[auditId];
    if (!audit) return state;
    const event = nextActivity(state.activity.length, auditId, "audit", "Evidence request moved", `Request moved to ${status}.`);
    return {
      audits: { ...state.audits, [auditId]: { ...audit, evidenceRequests: audit.evidenceRequests.map((request) => request.id === requestId ? { ...request, status } : request), activity: [event, ...audit.activity] } },
      activity: [event, ...state.activity],
    };
  }),
}));

function nextActivity(index: number, entityId: ID, entityType: EntityType, action: string, detail: string): ActivityEvent {
  return activity(index + 1000, entityId, entityType, action, detail);
}

function updateControl(state: EntitiesState, id: ID, patch: Partial<Control>, action: string, detail: string): Partial<EntitiesState> {
  const control = state.controls[id];
  if (!control) return state;
  const event = nextActivity(state.activity.length, id, "control", action, detail);
  const updated = { ...control, ...patch, updatedAt: iso(0), activity: [event, ...control.activity] };
  return { controls: { ...state.controls, [id]: updated }, activity: [event, ...state.activity] };
}

export const selectors = {
  failingControls: (state: EntitiesState) => Object.values(state.controls).filter((control) => control.status === "failing"),
  myTasks: (personId: ID) => (state: EntitiesState) => Object.values(state.tasks).filter((task) => task.assigneeId === personId),
  controlsByFramework: (key: string) => (state: EntitiesState) => Object.values(state.controls).filter((control) => control.frameworkMappings.some((mapping) => mapping.frameworkKey === key)),
};
