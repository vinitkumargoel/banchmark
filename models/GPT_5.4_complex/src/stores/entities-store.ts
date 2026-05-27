import { create } from "zustand";
import { nowIso } from "@/lib/date";
import { seedActivity, seedCollections } from "@/stores/entities-seed";
import type {
  ActivityEvent,
  Audit,
  AuditEvidenceRequest,
  Control,
  EntityKind,
  ID,
  Person,
  Risk,
  Task,
  TaskState,
  Vendor,
} from "@/types/domain";

interface Collections {
  controls: Record<ID, Control>;
  evidence: Record<ID, (typeof seedCollections.evidence)[string]>;
  risks: Record<ID, Risk>;
  vendors: Record<ID, Vendor>;
  audits: Record<ID, Audit>;
  incidents: Record<ID, (typeof seedCollections.incidents)[string]>;
  policies: Record<ID, (typeof seedCollections.policies)[string]>;
  trainings: Record<ID, (typeof seedCollections.trainings)[string]>;
  tasks: Record<ID, Task>;
  people: Record<ID, Person>;
  frameworks: Record<ID, (typeof seedCollections.frameworks)[string]>;
}

export interface EntitiesState extends Collections {
  activity: ActivityEvent[];
  createRiskDraft: Partial<Risk>;
  updateControlOwner: (controlId: ID, ownerId: ID, actorId: ID) => void;
  updateControlNextReview: (controlId: ID, nextReview: string, actorId: ID) => void;
  moveControlStatus: (controlId: ID, status: Control["status"], actorId: ID) => void;
  bulkUpdateControls: (controlIds: ID[], mutation: "owner" | "needs_review" | "archive", actorId: ID, ownerId?: ID) => void;
  appendControlComment: (controlId: ID, comment: Control["comments"][number], actorId: ID) => void;
  createRisk: (risk: Risk) => void;
  updateRisk: (riskId: ID, update: Partial<Risk>, actorId: ID) => void;
  moveTask: (taskId: ID, state: TaskState, actorId: ID) => void;
  moveAuditEvidenceRequest: (auditId: ID, requestId: ID, status: AuditEvidenceRequest["status"], actorId: ID) => void;
  createVendor: (vendor: Vendor) => void;
  createControl: (control: Control) => void;
}

function withActivity<T extends { id: ID; activity: ActivityEvent[]; updatedAt: string }>(
  entity: T,
  event: ActivityEvent,
) {
  return {
    ...entity,
    updatedAt: nowIso(),
    activity: [event, ...entity.activity],
  };
}

function recordEvent(entityId: ID, entityKind: EntityKind, actorId: ID, action: string): ActivityEvent {
  return {
    id: `${entityKind}-${entityId}-${Date.now()}`,
    entityId,
    entityKind,
    actorId,
    action,
    createdAt: nowIso(),
  };
}

const collections: Collections = {
  ...seedCollections,
};

export const useEntitiesStore = create<EntitiesState>((set) => ({
  ...collections,
  activity: seedActivity,
  createRiskDraft: {},
  updateControlOwner(controlId, ownerId, actorId) {
    set((state) => {
      const control = state.controls[controlId];
      if (!control) return state;
      const event = recordEvent(controlId, "control", actorId, "Owner updated");
      return {
        controls: {
          ...state.controls,
          [controlId]: withActivity({ ...control, ownerId }, event),
        },
        activity: [event, ...state.activity],
      };
    });
  },
  updateControlNextReview(controlId, nextReview, actorId) {
    set((state) => {
      const control = state.controls[controlId];
      if (!control) return state;
      const event = recordEvent(controlId, "control", actorId, "Next review updated");
      return {
        controls: {
          ...state.controls,
          [controlId]: withActivity({ ...control, nextReview }, event),
        },
        activity: [event, ...state.activity],
      };
    });
  },
  moveControlStatus(controlId, status, actorId) {
    set((state) => {
      const control = state.controls[controlId];
      if (!control) return state;
      const event = recordEvent(controlId, "control", actorId, `Status changed to ${status}`);
      return {
        controls: {
          ...state.controls,
          [controlId]: withActivity({ ...control, status }, event),
        },
        activity: [event, ...state.activity],
      };
    });
  },
  bulkUpdateControls(controlIds, mutation, actorId, ownerId) {
    set((state) => {
      const nextControls = { ...state.controls };
      const nextActivity = [...state.activity];
      for (const controlId of controlIds) {
        const control = nextControls[controlId];
        if (!control) continue;
        const event = recordEvent(controlId, "control", actorId, `Bulk action: ${mutation}`);
        nextControls[controlId] = withActivity(
          {
            ...control,
            ownerId: mutation === "owner" && ownerId ? ownerId : control.ownerId,
            status: mutation === "needs_review" ? "needs_review" : control.status,
          },
          event,
        );
        nextActivity.unshift(event);
      }
      return { controls: nextControls, activity: nextActivity };
    });
  },
  appendControlComment(controlId, comment, actorId) {
    set((state) => {
      const control = state.controls[controlId];
      if (!control) return state;
      const event = recordEvent(controlId, "control", actorId, "Comment added");
      return {
        controls: {
          ...state.controls,
          [controlId]: withActivity({ ...control, comments: [...control.comments, comment] }, event),
        },
        activity: [event, ...state.activity],
      };
    });
  },
  createRisk(risk) {
    set((state) => ({
      risks: { ...state.risks, [risk.id]: risk },
      activity: [...risk.activity, ...state.activity],
      createRiskDraft: {},
    }));
  },
  updateRisk(riskId, update, actorId) {
    set((state) => {
      const risk = state.risks[riskId];
      if (!risk) return state;
      const event = recordEvent(riskId, "risk", actorId, "Risk updated");
      return {
        risks: { ...state.risks, [riskId]: withActivity({ ...risk, ...update }, event) },
        activity: [event, ...state.activity],
      };
    });
  },
  moveTask(taskId, stateValue, actorId) {
    set((state) => {
      const task = state.tasks[taskId];
      if (!task) return state;
      const event = recordEvent(taskId, "task", actorId, `Task moved to ${stateValue}`);
      return {
        tasks: { ...state.tasks, [taskId]: withActivity({ ...task, state: stateValue }, event) },
        activity: [event, ...state.activity],
      };
    });
  },
  moveAuditEvidenceRequest(auditId, requestId, status, actorId) {
    set((state) => {
      const audit = state.audits[auditId];
      if (!audit) return state;
      const event = recordEvent(auditId, "audit", actorId, `Evidence request moved to ${status}`);
      return {
        audits: {
          ...state.audits,
          [auditId]: withActivity(
            {
              ...audit,
              evidenceRequests: audit.evidenceRequests.map((item) =>
                item.id === requestId ? { ...item, status } : item,
              ),
            },
            event,
          ),
        },
        activity: [event, ...state.activity],
      };
    });
  },
  createVendor(vendor) {
    set((state) => ({ vendors: { ...state.vendors, [vendor.id]: vendor } }));
  },
  createControl(control) {
    set((state) => ({ controls: { ...state.controls, [control.id]: control } }));
  },
}));
