import { create } from "zustand";
import { createDataset } from "@/data/dataset";
import type {
  ActivityEvent,
  Audit,
  Control,
  EntityCollections,
  FrameworkKey,
  ID,
  Person,
  Policy,
  Risk,
  Task,
  Vendor,
} from "@/types";

interface EntitiesState extends EntityCollections {
  seed: () => void;
  addActivityEvent: (event: ActivityEvent) => void;
  updateControl: (controlId: ID, patch: Partial<Control>, actorId: ID, action: string) => void;
  updateControlStatus: (controlId: ID, status: Control["status"], actorId: ID) => void;
  reassignControl: (controlId: ID, ownerId: ID, actorId: ID) => void;
  updateControlNextReview: (controlId: ID, nextReviewAt: string, actorId: ID) => void;
  addControlComment: (controlId: ID, authorId: ID, body: string, mentions: ID[]) => void;
  createControl: (control: Omit<Control, "activity" | "createdAt" | "updatedAt">, actorId: ID) => void;
  createRisk: (risk: Omit<Risk, "activity" | "createdAt" | "updatedAt">, actorId: ID) => void;
  updateRisk: (riskId: ID, patch: Partial<Risk>, actorId: ID, action: string) => void;
  updateRiskAction: (riskId: ID, actionId: ID, patch: Partial<Risk["actions"][number]>, actorId: ID) => void;
  moveTask: (taskId: ID, status: Task["status"], actorId: ID) => void;
  createVendor: (vendor: Omit<Vendor, "activity" | "createdAt" | "updatedAt">, actorId: ID) => void;
  updateVendor: (vendorId: ID, patch: Partial<Vendor>, actorId: ID, action: string) => void;
  updateAuditEvidenceRequest: (auditId: ID, requestId: ID, status: Audit["evidenceRequests"][number]["status"], actorId: ID) => void;
  updatePolicyVersions: (policyId: ID, patch: Partial<Policy>, actorId: ID) => void;
  updateTrainingCompletion: (trainingId: ID, completionRate: number, actorId: ID) => void;
}

const initialData = createDataset();

function newActivity(entityType: string, entityId: ID, actorId: ID, action: string, detail?: string): ActivityEvent {
  return {
    id: `${entityType}-${entityId}-${action}-${Date.now()}`,
    entityType,
    entityId,
    actorId,
    action,
    createdAt: new Date().toISOString(),
    ...(detail ? { detail } : {}),
  };
}

function updateCollection<T extends { id: ID; activity: ActivityEvent[] }>(
  collection: Record<ID, T>,
  id: ID,
  patch: Partial<T>,
  event: ActivityEvent,
): Record<ID, T> {
  const current = collection[id];
  if (!current) return collection;
  return {
    ...collection,
    [id]: {
      ...current,
      ...patch,
      updatedAt: event.createdAt,
      activity: [event, ...current.activity],
    },
  };
}

export const useEntitiesStore = create<EntitiesState>()((set, get) => ({
  ...initialData,
  seed: () => set({ ...createDataset() }),
  addActivityEvent: (event) => set((state) => ({ activity: [event, ...state.activity] })),
  updateControl: (controlId, patch, actorId, action) =>
    set((state) => {
      const event = newActivity("control", controlId, actorId, action);
      return {
        controls: updateCollection(state.controls, controlId, patch, event),
        activity: [event, ...state.activity],
      };
    }),
  updateControlStatus: (controlId, status, actorId) =>
    get().updateControl(controlId, { status }, actorId, `set status to ${status}`),
  reassignControl: (controlId, ownerId, actorId) =>
    get().updateControl(controlId, { ownerId }, actorId, "reassigned owner"),
  updateControlNextReview: (controlId, nextReviewAt, actorId) =>
    get().updateControl(controlId, { nextReviewAt }, actorId, "updated next review date"),
  addControlComment: (controlId, authorId, body, mentions) =>
    set((state) => {
      const control = state.controls[controlId];
      if (!control) return state;
      const event = newActivity("control", controlId, authorId, "added comment", body);
      return {
        controls: {
          ...state.controls,
          [controlId]: {
            ...control,
            updatedAt: event.createdAt,
            comments: [
              {
                id: event.id,
                authorId,
                body,
                mentions,
                createdAt: event.createdAt,
              },
              ...control.comments,
            ],
            activity: [event, ...control.activity],
          },
        },
        activity: [event, ...state.activity],
      };
    }),
  createControl: (control, actorId) =>
    set((state) => {
      const event = newActivity("control", control.id, actorId, "created control");
      return {
        controls: {
          ...state.controls,
          [control.id]: { ...control, createdAt: event.createdAt, updatedAt: event.createdAt, activity: [event] },
        },
        activity: [event, ...state.activity],
      };
    }),
  createRisk: (risk, actorId) =>
    set((state) => {
      const event = newActivity("risk", risk.id, actorId, "created risk");
      return {
        risks: {
          ...state.risks,
          [risk.id]: { ...risk, createdAt: event.createdAt, updatedAt: event.createdAt, activity: [event] },
        },
        activity: [event, ...state.activity],
      };
    }),
  updateRisk: (riskId, patch, actorId, action) =>
    set((state) => {
      const event = newActivity("risk", riskId, actorId, action);
      return {
        risks: updateCollection(state.risks, riskId, patch, event),
        activity: [event, ...state.activity],
      };
    }),
  updateRiskAction: (riskId, actionId, patch, actorId) =>
    set((state) => {
      const risk = state.risks[riskId];
      if (!risk) return state;
      const event = newActivity("risk", riskId, actorId, "updated treatment action");
      return {
        risks: {
          ...state.risks,
          [riskId]: {
            ...risk,
            updatedAt: event.createdAt,
            activity: [event, ...risk.activity],
            actions: risk.actions.map((item) => (item.id === actionId ? { ...item, ...patch } : item)),
          },
        },
        activity: [event, ...state.activity],
      };
    }),
  moveTask: (taskId, status, actorId) =>
    set((state) => {
      const task = state.tasks[taskId];
      if (!task) return state;
      const event = newActivity("task", taskId, actorId, `moved to ${status}`);
      return {
        tasks: {
          ...state.tasks,
          [taskId]: { ...task, status, updatedAt: event.createdAt, activity: [event, ...task.activity] },
        },
        activity: [event, ...state.activity],
      };
    }),
  createVendor: (vendor, actorId) =>
    set((state) => {
      const event = newActivity("vendor", vendor.id, actorId, "created vendor");
      return {
        vendors: {
          ...state.vendors,
          [vendor.id]: { ...vendor, createdAt: event.createdAt, updatedAt: event.createdAt, activity: [event] },
        },
        activity: [event, ...state.activity],
      };
    }),
  updateVendor: (vendorId, patch, actorId, action) =>
    set((state) => {
      const event = newActivity("vendor", vendorId, actorId, action);
      return {
        vendors: updateCollection(state.vendors, vendorId, patch, event),
        activity: [event, ...state.activity],
      };
    }),
  updateAuditEvidenceRequest: (auditId, requestId, status, actorId) =>
    set((state) => {
      const audit = state.audits[auditId];
      if (!audit) return state;
      const event = newActivity("audit", auditId, actorId, `updated evidence request to ${status}`);
      return {
        audits: {
          ...state.audits,
          [auditId]: {
            ...audit,
            updatedAt: event.createdAt,
            evidenceRequests: audit.evidenceRequests.map((request) =>
              request.id === requestId ? { ...request, status } : request,
            ),
            activity: [event, ...audit.activity],
            timeline: [event, ...audit.timeline],
          },
        },
        activity: [event, ...state.activity],
      };
    }),
  updatePolicyVersions: (policyId, patch, actorId) =>
    set((state) => {
      const policy = state.policies[policyId];
      if (!policy) return state;
      const event = newActivity("policy", policyId, actorId, "updated policy");
      return {
        policies: {
          ...state.policies,
          [policyId]: { ...policy, ...patch, updatedAt: event.createdAt, activity: [event, ...policy.activity] },
        },
        activity: [event, ...state.activity],
      };
    }),
  updateTrainingCompletion: (trainingId, completionRate, actorId) =>
    set((state) => {
      const training = state.trainings[trainingId];
      if (!training) return state;
      const event = newActivity("training", trainingId, actorId, "updated completion rate");
      return {
        trainings: {
          ...state.trainings,
          [trainingId]: {
            ...training,
            completionRate,
            updatedAt: event.createdAt,
            activity: [event, ...training.activity],
          },
        },
        activity: [event, ...state.activity],
      };
    }),
}));

export const selectControlsByFramework =
  (key: FrameworkKey) =>
  (state: EntitiesState): Control[] =>
    Object.values(state.controls).filter((control) => control.frameworkRequirements.some((req) => req.frameworkKey === key));

export const selectFailingControls = (state: EntitiesState): Control[] =>
  Object.values(state.controls).filter((control) => control.status === "failing");

export const selectMyTasks = (personId: ID) => (state: EntitiesState): Task[] =>
  Object.values(state.tasks).filter((task) => task.assigneeId === personId);

export const selectControlById = (id: ID) => (state: EntitiesState): Control | undefined => state.controls[id];
export const selectRiskById = (id: ID) => (state: EntitiesState): Risk | undefined => state.risks[id];
export const selectVendorById = (id: ID) => (state: EntitiesState): Vendor | undefined => state.vendors[id];
export const selectAuditById = (id: ID) => (state: EntitiesState): Audit | undefined => state.audits[id];
export const selectPolicyById = (id: ID) => (state: EntitiesState): Policy | undefined => state.policies[id];
export const selectTrainingById = (id: ID) => (state: EntitiesState): import("@/types").Training | undefined => state.trainings[id];
export const selectPersonById = (id: ID) => (state: EntitiesState): Person | undefined => state.people[id];

export const selectCurrentUser = (state: EntitiesState): Person | undefined =>
  Object.values(state.people).find((person) => person.isCurrentUser);

export const selectAuditMilestones = (state: EntitiesState): Audit[] =>
  Object.values(state.audits)
    .slice()
    .sort((left, right) => left.nextMilestoneAt.localeCompare(right.nextMilestoneAt));

export const selectOverviewMetrics = (state: EntitiesState) => ({
  controlsFailing: selectFailingControls(state).length,
  openFindings: Object.values(state.audits).reduce((sum, audit) => sum + audit.openFindingsCount, 0),
  expiringEvidence: Object.values(state.evidence).filter((item) => item.status === "expiring_soon").length,
  highRisks: Object.values(state.risks).filter((risk) => risk.status !== "closed" && risk.residualScore >= 15).length,
  vendorsDue: Object.values(state.vendors).filter((vendor) => {
    const dueInDays = Math.ceil((new Date(vendor.contractEndAt).getTime() - Date.now()) / (24 * 60 * 60 * 1000));
    return dueInDays <= 30;
  }).length,
  incidents: Object.values(state.incidents).filter((incident) => incident.state !== "closed").length,
  tasks: Object.values(state.tasks).length,
});
