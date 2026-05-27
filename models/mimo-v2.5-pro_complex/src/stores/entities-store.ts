import { create } from "zustand";
import { mockData } from "../data";
import type {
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
  ControlStatus,
  RiskStatus,
  TaskState,
  ID,
} from "../types";

interface EntitiesState {
  controls: Record<ID, Control>;
  evidence: Record<ID, Evidence>;
  risks: Record<ID, Risk>;
  vendors: Record<ID, Vendor>;
  audits: Record<ID, Audit>;
  incidents: Record<ID, Incident>;
  policies: Record<ID, Policy>;
  trainings: Record<ID, Training>;
  tasks: Record<ID, Task>;
  people: Record<ID, Person>;
  frameworks: Record<ID, Framework>;
  activity: ActivityEvent[];
}

interface EntitiesActions {
  updateControl: (id: ID, updates: Partial<Control>) => void;
  updateControlStatus: (id: ID, status: ControlStatus) => void;
  updateRisk: (id: ID, updates: Partial<Risk>) => void;
  updateRiskStatus: (id: ID, status: RiskStatus) => void;
  updateTask: (id: ID, updates: Partial<Task>) => void;
  updateTaskState: (id: ID, state: TaskState) => void;
  addControl: (control: Control) => void;
  addRisk: (risk: Risk) => void;
  addVendor: (vendor: Vendor) => void;
  updateVendor: (id: ID, updates: Partial<Vendor>) => void;
  updateIncident: (id: ID, updates: Partial<Incident>) => void;
  updatePolicy: (id: ID, updates: Partial<Policy>) => void;
  bulkUpdateControls: (ids: ID[], updates: Partial<Control>) => void;
  appendActivity: (event: Omit<ActivityEvent, "id" | "timestamp">) => void;
}

function toRecord<T extends { id: string }>(items: T[]): Record<string, T> {
  const record: Record<string, T> = {};
  for (const item of items) {
    record[item.id] = item;
  }
  return record;
}

const initialState: EntitiesState = {
  controls: toRecord(mockData.controls),
  evidence: toRecord(mockData.evidence),
  risks: toRecord(mockData.risks),
  vendors: toRecord(mockData.vendors),
  audits: toRecord(mockData.audits),
  incidents: toRecord(mockData.incidents),
  policies: toRecord(mockData.policies),
  trainings: toRecord(mockData.trainings),
  tasks: toRecord(mockData.tasks),
  people: toRecord(mockData.people),
  frameworks: toRecord(mockData.frameworks),
  activity: mockData.activity,
};

export const useEntitiesStore = create<EntitiesState & EntitiesActions>()((set, get) => ({
  ...initialState,

  updateControl: (id, updates) => {
    set((state) => ({
      controls: {
        ...state.controls,
        [id]: { ...state.controls[id]!, ...updates, updatedAt: new Date().toISOString() },
      },
    }));
  },

  updateControlStatus: (id, status) => {
    const control = get().controls[id];
    if (!control) return;
    set((state) => ({
      controls: {
        ...state.controls,
        [id]: { ...control, status, updatedAt: new Date().toISOString() },
      },
    }));
    get().appendActivity({
      actorId: "p01",
      action: "changed status of",
      entityId: id,
      entityType: "control",
      entityName: control.name,
      details: `Status changed to ${status}`,
    });
  },

  updateRisk: (id, updates) => {
    set((state) => ({
      risks: {
        ...state.risks,
        [id]: { ...state.risks[id]!, ...updates, updatedAt: new Date().toISOString() },
      },
    }));
  },

  updateRiskStatus: (id, status) => {
    const risk = get().risks[id];
    if (!risk) return;
    set((state) => ({
      risks: {
        ...state.risks,
        [id]: { ...risk, status, updatedAt: new Date().toISOString() },
      },
    }));
    get().appendActivity({
      actorId: "p01",
      action: "changed status of",
      entityId: id,
      entityType: "risk",
      entityName: risk.title,
      details: `Status changed to ${status}`,
    });
  },

  updateTask: (id, updates) => {
    set((state) => ({
      tasks: {
        ...state.tasks,
        [id]: { ...state.tasks[id]!, ...updates, updatedAt: new Date().toISOString() },
      },
    }));
  },

  updateTaskState: (id, taskState) => {
    const task = get().tasks[id];
    if (!task) return;
    set((state) => ({
      tasks: {
        ...state.tasks,
        [id]: { ...task, state: taskState, updatedAt: new Date().toISOString() },
      },
    }));
    get().appendActivity({
      actorId: "p01",
      action: "moved",
      entityId: id,
      entityType: "task",
      entityName: task.title,
      details: `Moved to ${taskState}`,
    });
  },

  addControl: (control) => {
    set((state) => ({
      controls: { ...state.controls, [control.id]: control },
    }));
    get().appendActivity({
      actorId: control.createdBy,
      action: "created",
      entityId: control.id,
      entityType: "control",
      entityName: control.name,
    });
  },

  addRisk: (risk) => {
    set((state) => ({
      risks: { ...state.risks, [risk.id]: risk },
    }));
    get().appendActivity({
      actorId: risk.createdBy,
      action: "created",
      entityId: risk.id,
      entityType: "risk",
      entityName: risk.title,
    });
  },

  addVendor: (vendor) => {
    set((state) => ({
      vendors: { ...state.vendors, [vendor.id]: vendor },
    }));
    get().appendActivity({
      actorId: vendor.ownerId,
      action: "added vendor",
      entityId: vendor.id,
      entityType: "vendor",
      entityName: vendor.name,
    });
  },

  updateVendor: (id, updates) => {
    set((state) => ({
      vendors: {
        ...state.vendors,
        [id]: { ...state.vendors[id]!, ...updates, updatedAt: new Date().toISOString() },
      },
    }));
  },

  updateIncident: (id, updates) => {
    set((state) => ({
      incidents: {
        ...state.incidents,
        [id]: { ...state.incidents[id]!, ...updates, updatedAt: new Date().toISOString() },
      },
    }));
  },

  updatePolicy: (id, updates) => {
    set((state) => ({
      policies: {
        ...state.policies,
        [id]: { ...state.policies[id]!, ...updates, updatedAt: new Date().toISOString() },
      },
    }));
  },

  bulkUpdateControls: (ids, updates) => {
    const now = new Date().toISOString();
    set((state) => {
      const newControls = { ...state.controls };
      for (const id of ids) {
        const ctrl = newControls[id];
        if (ctrl) {
          newControls[id] = { ...ctrl, ...updates, updatedAt: now };
        }
      }
      return { controls: newControls };
    });
    const firstId = ids[0];
    if (firstId) {
      const control = get().controls[firstId];
      if (control) {
        get().appendActivity({
          actorId: "p01",
          action: "bulk updated",
          entityId: firstId,
          entityType: "control",
          entityName: `${ids.length} controls`,
          details: `Updated ${ids.length} controls`,
        });
      }
    }
  },

  appendActivity: (event) => {
    const newEvent: ActivityEvent = {
      ...event,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      activity: [newEvent, ...state.activity],
      controls: event.entityType === "control" && state.controls[event.entityId]
        ? {
            ...state.controls,
            [event.entityId]: {
              ...state.controls[event.entityId]!,
              activity: [newEvent, ...state.controls[event.entityId]!.activity],
            },
          }
        : state.controls,
      risks: event.entityType === "risk" && state.risks[event.entityId]
        ? {
            ...state.risks,
            [event.entityId]: {
              ...state.risks[event.entityId]!,
              activity: [newEvent, ...state.risks[event.entityId]!.activity],
            },
          }
        : state.risks,
    }));
  },
}));

// Helper hooks that return stable references using Object.keys comparison
// Instead of returning new arrays, these return the record directly
// Components should derive arrays locally with useMemo

export function useControls() {
  return useEntitiesStore((s) => s.controls);
}

export function useEvidence() {
  return useEntitiesStore((s) => s.evidence);
}

export function useRisks() {
  return useEntitiesStore((s) => s.risks);
}

export function useVendors() {
  return useEntitiesStore((s) => s.vendors);
}

export function useAudits() {
  return useEntitiesStore((s) => s.audits);
}

export function useIncidents() {
  return useEntitiesStore((s) => s.incidents);
}

export function usePolicies() {
  return useEntitiesStore((s) => s.policies);
}

export function useTrainings() {
  return useEntitiesStore((s) => s.trainings);
}

export function useTasks() {
  return useEntitiesStore((s) => s.tasks);
}

export function usePeople() {
  return useEntitiesStore((s) => s.people);
}

export function useFrameworks() {
  return useEntitiesStore((s) => s.frameworks);
}

export function useActivity() {
  return useEntitiesStore((s) => s.activity);
}

// Selector hooks that compute derived data - use inside components with useMemo
export function useCurrentPerson() {
  const people = usePeople();
  return Object.values(people).find((p) => p.isCurrentUser);
}

export function usePersonMap() {
  const people = usePeople();
  return Object.values(people).reduce((map, p) => {
    map[p.id] = p.name;
    return map;
  }, {} as Record<string, string>);
}
