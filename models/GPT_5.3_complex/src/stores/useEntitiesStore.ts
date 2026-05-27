import { create } from "zustand";
import type {
  ActivityEvent,
  Audit,
  Control,
  ControlStatus,
  Evidence,
  Framework,
  Incident,
  Person,
  Policy,
  Risk,
  Task,
  TaskState,
  Training,
  Vendor
} from "../types";
import { makeDate } from "../data/seed";
import { initialEntities } from "./entitySeed";

interface EntitiesState {
  controls: Record<string, Control>;
  evidence: Record<string, Evidence>;
  risks: Record<string, Risk>;
  vendors: Record<string, Vendor>;
  audits: Record<string, Audit>;
  incidents: Record<string, Incident>;
  policies: Record<string, Policy>;
  trainings: Record<string, Training>;
  tasks: Record<string, Task>;
  people: Record<string, Person>;
  frameworks: Record<string, Framework>;
  activity: ActivityEvent[];
  addActivity: (event: ActivityEvent) => void;
  updateControlStatus: (id: string, status: ControlStatus, actorId: string) => void;
  updateControlOwner: (id: string, ownerId: string, actorId: string) => void;
  updateControlNextReview: (id: string, nextReviewAt: string, actorId: string) => void;
  createControl: (partial: Pick<Control, "name" | "ownerId">, actorId: string) => string;
  createRisk: (risk: Risk) => void;
  upsertRiskAction: (riskId: string, actionId: string, done: boolean, actorId: string) => void;
  moveTask: (taskId: string, state: TaskState, actorId: string) => void;
  moveAuditEvidenceRequest: (auditId: string, requestId: string, status: Audit["evidenceRequests"][number]["status"], actorId: string) => void;
}

function appendEntityEvent<T extends { activity: ActivityEvent[] }>(
  target: T,
  event: ActivityEvent
): T {
  return { ...target, activity: [event, ...target.activity].slice(0, 40) };
}

function makeEvent(entityType: ActivityEvent["entityType"], entityId: string, actorId: string, action: string): ActivityEvent {
  return {
    id: `ACT-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    entityType,
    entityId,
    actorId,
    action,
    at: new Date().toISOString(),
    meta: { source: "ui" }
  };
}

export const useEntitiesStore = create<EntitiesState>((set, get) => ({
  ...initialEntities,
  addActivity: (event) => set({ activity: [event, ...get().activity].slice(0, 500) }),
  updateControlStatus: (id, status, actorId) => {
    const control = get().controls[id];
    if (!control) return;
    const event = makeEvent("control", id, actorId, `set status to ${status}`);
    set({
      controls: { ...get().controls, [id]: appendEntityEvent({ ...control, status, updatedAt: new Date().toISOString() }, event) },
      activity: [event, ...get().activity]
    });
  },
  updateControlOwner: (id, ownerId, actorId) => {
    const control = get().controls[id];
    if (!control) return;
    const event = makeEvent("control", id, actorId, `reassigned owner`);
    set({
      controls: { ...get().controls, [id]: appendEntityEvent({ ...control, ownerId, updatedAt: new Date().toISOString() }, event) },
      activity: [event, ...get().activity]
    });
  },
  updateControlNextReview: (id, nextReviewAt, actorId) => {
    const control = get().controls[id];
    if (!control) return;
    const event = makeEvent("control", id, actorId, `updated next review date`);
    set({
      controls: { ...get().controls, [id]: appendEntityEvent({ ...control, nextReviewAt, updatedAt: new Date().toISOString() }, event) },
      activity: [event, ...get().activity]
    });
  },
  createControl: (partial, actorId) => {
    const nextCode = Object.keys(get().controls).length + 5000;
    const id = `CTL-${nextCode.toString().padStart(5, "0")}`;
    const control: Control = {
      id,
      code: id,
      name: partial.name,
      ownerId: partial.ownerId,
      description: "New control created from modal.",
      implementationGuidance: "Add guidance.",
      testProcedure: "Add test steps.",
      status: "not_started",
      reviewCadenceDays: 90,
      lastReviewedAt: makeDate(-1),
      nextReviewAt: makeDate(45),
      frameworkRequirements: [],
      evidenceIds: [],
      comments: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: actorId,
      activity: []
    };
    const event = makeEvent("control", id, actorId, "created control");
    set({
      controls: { ...get().controls, [id]: appendEntityEvent(control, event) },
      activity: [event, ...get().activity]
    });
    return id;
  },
  createRisk: (risk) => {
    const event = makeEvent("risk", risk.id, risk.createdBy, "created risk");
    set({
      risks: { ...get().risks, [risk.id]: appendEntityEvent(risk, event) },
      activity: [event, ...get().activity]
    });
  },
  upsertRiskAction: (riskId, actionId, done, actorId) => {
    const risk = get().risks[riskId];
    if (!risk) return;
    const event = makeEvent("risk", riskId, actorId, done ? "completed mitigating action" : "reopened mitigating action");
    const next = {
      ...risk,
      mitigatingActions: risk.mitigatingActions.map((action) => (action.id === actionId ? { ...action, done } : action)),
      updatedAt: new Date().toISOString()
    };
    set({
      risks: { ...get().risks, [riskId]: appendEntityEvent(next, event) },
      activity: [event, ...get().activity]
    });
  },
  moveTask: (taskId, state, actorId) => {
    const task = get().tasks[taskId];
    if (!task) return;
    const event = makeEvent("task", taskId, actorId, `moved task to ${state}`);
    set({
      tasks: { ...get().tasks, [taskId]: appendEntityEvent({ ...task, state, updatedAt: new Date().toISOString() }, event) },
      activity: [event, ...get().activity]
    });
  },
  moveAuditEvidenceRequest: (auditId, requestId, status, actorId) => {
    const audit = get().audits[auditId];
    if (!audit) return;
    const event = makeEvent("audit", auditId, actorId, `moved evidence request to ${status}`);
    set({
      audits: {
        ...get().audits,
        [auditId]: appendEntityEvent(
          {
            ...audit,
            evidenceRequests: audit.evidenceRequests.map((item) => (item.id === requestId ? { ...item, status } : item))
          },
          event
        )
      },
      activity: [event, ...get().activity]
    });
  }
}));
