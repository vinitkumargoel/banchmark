import { create } from "zustand";
import type {
  Control, Evidence, Risk, Vendor, Audit, Incident,
  Policy, Training, Task, ActivityEvent, ActivityEventType,
  ControlStatus, RiskStatus, IncidentState, PolicyState, TaskState,
  EvidenceStatus, FrameworkKey,
} from "../types";
import { CONTROLS } from "../data/controls";
import { EVIDENCE } from "../data/evidence";
import { RISKS } from "../data/risks";
import { VENDORS } from "../data/vendors";
import { AUDITS } from "../data/audits";
import { INCIDENTS } from "../data/incidents";
import { POLICIES } from "../data/policies";
import { TRAININGS } from "../data/trainings";
import { TASKS } from "../data/tasks";
import { CURRENT_USER } from "../data/people";

export interface GlobalActivityEvent extends ActivityEvent {
  entityTitle: string;
}

function genId() {
  return Math.random().toString(36).slice(2, 9);
}

function makeEvent(
  entityId: string,
  entityType: string,
  type: ActivityEventType,
  description: string,
): ActivityEvent {
  return {
    id: genId(),
    entityId,
    entityType,
    type,
    actorId: CURRENT_USER.id,
    actorName: CURRENT_USER.name,
    timestamp: new Date().toISOString(),
    description,
  };
}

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
  globalActivity: GlobalActivityEvent[];

  // Control mutations
  updateControlStatus: (id: string, status: ControlStatus) => void;
  updateControlOwner: (id: string, ownerId: string) => void;
  updateControlNextReview: (id: string, date: string | null) => void;
  addControl: (control: Omit<Control, "id" | "createdAt" | "updatedAt" | "activity" | "comments">) => void;

  // Evidence mutations
  updateEvidenceStatus: (id: string, status: EvidenceStatus) => void;
  addEvidence: (evidence: Omit<Evidence, "id" | "createdAt" | "updatedAt" | "activity">) => void;

  // Risk mutations
  updateRiskStatus: (id: string, status: RiskStatus) => void;
  addRisk: (risk: Omit<Risk, "id" | "createdAt" | "updatedAt" | "activity" | "comments">) => void;

  // Vendor mutations
  addVendor: (vendor: Omit<Vendor, "id" | "createdAt" | "updatedAt" | "activity">) => void;

  // Audit mutations
  updateEvidenceRequestStatus: (auditId: string, requestId: string, status: "requested" | "provided" | "accepted" | "rejected") => void;

  // Incident mutations
  updateIncidentState: (id: string, state: IncidentState) => void;

  // Policy mutations
  updatePolicyState: (id: string, state: PolicyState) => void;

  // Task mutations
  updateTaskState: (id: string, state: TaskState) => void;
  addTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt" | "activity">) => void;

  // Selectors
  selectFailingControls: () => Control[];
  selectMyTasks: (personId: string) => Task[];
  selectControlsByFramework: (key: FrameworkKey) => Control[];
  selectExpiringEvidence: () => Evidence[];
  selectHighRisks: () => Risk[];
}

export const useEntitiesStore = create<EntitiesState>()((set, get) => ({
  controls: CONTROLS,
  evidence: EVIDENCE,
  risks: RISKS,
  vendors: VENDORS,
  audits: AUDITS,
  incidents: INCIDENTS,
  policies: POLICIES,
  trainings: TRAININGS,
  tasks: TASKS,
  globalActivity: [],

  updateControlStatus: (id, status) => {
    const event = makeEvent(id, "control", "status_changed", `Status changed to ${status}`);
    set((s) => ({
      controls: s.controls.map((c) =>
        c.id === id ? { ...c, status, updatedAt: new Date().toISOString(), activity: [...c.activity, event] } : c
      ),
      globalActivity: [{ ...event, entityTitle: s.controls.find((c) => c.id === id)?.name ?? id }, ...s.globalActivity].slice(0, 500),
    }));
  },

  updateControlOwner: (id, ownerId) => {
    const event = makeEvent(id, "control", "owner_assigned", `Owner updated`);
    set((s) => ({
      controls: s.controls.map((c) =>
        c.id === id ? { ...c, ownerId, updatedAt: new Date().toISOString(), activity: [...c.activity, event] } : c
      ),
      globalActivity: [{ ...event, entityTitle: s.controls.find((c) => c.id === id)?.name ?? id }, ...s.globalActivity].slice(0, 500),
    }));
  },

  updateControlNextReview: (id, date) => {
    const event = makeEvent(id, "control", "updated", `Next review date updated`);
    set((s) => ({
      controls: s.controls.map((c) =>
        c.id === id ? { ...c, nextReviewAt: date ?? null, updatedAt: new Date().toISOString(), activity: [...c.activity, event] } : c
      ),
      globalActivity: [{ ...event, entityTitle: s.controls.find((c) => c.id === id)?.name ?? id }, ...s.globalActivity].slice(0, 500),
    }));
  },

  addControl: (controlData) => {
    const newControl: Control = {
      ...controlData,
      id: `CTL-${String(Math.floor(Math.random() * 90000 + 10000))}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activity: [],
      comments: [],
    };
    const event = makeEvent(newControl.id, "control", "created", `Control created`);
    newControl.activity = [event];
    set((s) => ({
      controls: [...s.controls, newControl],
      globalActivity: [{ ...event, entityTitle: newControl.name }, ...s.globalActivity].slice(0, 500),
    }));
  },

  updateEvidenceStatus: (id, status) => {
    const event = makeEvent(id, "evidence", "status_changed", `Status changed to ${status}`);
    set((s) => ({
      evidence: s.evidence.map((e) =>
        e.id === id ? { ...e, status, updatedAt: new Date().toISOString(), activity: [...e.activity, event] } : e
      ),
      globalActivity: [{ ...event, entityTitle: s.evidence.find((e) => e.id === id)?.name ?? id }, ...s.globalActivity].slice(0, 500),
    }));
  },

  addEvidence: (evidenceData) => {
    const newEvidence: Evidence = {
      ...evidenceData,
      id: `EV-${String(Math.floor(Math.random() * 9000 + 1000))}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activity: [],
    };
    const event = makeEvent(newEvidence.id, "evidence", "created", `Evidence added`);
    newEvidence.activity = [event];
    set((s) => ({
      evidence: [...s.evidence, newEvidence],
      globalActivity: [{ ...event, entityTitle: newEvidence.name }, ...s.globalActivity].slice(0, 500),
    }));
  },

  updateRiskStatus: (id, status) => {
    const event = makeEvent(id, "risk", "status_changed", `Status changed to ${status}`);
    set((s) => ({
      risks: s.risks.map((r) =>
        r.id === id ? { ...r, status, updatedAt: new Date().toISOString(), activity: [...r.activity, event] } : r
      ),
      globalActivity: [{ ...event, entityTitle: s.risks.find((r) => r.id === id)?.title ?? id }, ...s.globalActivity].slice(0, 500),
    }));
  },

  addRisk: (riskData) => {
    const newRisk: Risk = {
      ...riskData,
      id: `RSK-${String(Math.floor(Math.random() * 900 + 100))}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activity: [],
      comments: [],
    };
    const event = makeEvent(newRisk.id, "risk", "created", `Risk created`);
    newRisk.activity = [event];
    set((s) => ({
      risks: [...s.risks, newRisk],
      globalActivity: [{ ...event, entityTitle: newRisk.title }, ...s.globalActivity].slice(0, 500),
    }));
  },

  addVendor: (vendorData) => {
    const newVendor: Vendor = {
      ...vendorData,
      id: `VND-${String(Math.floor(Math.random() * 900 + 100))}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activity: [],
    };
    const event = makeEvent(newVendor.id, "vendor", "created", `Vendor added`);
    newVendor.activity = [event];
    set((s) => ({
      vendors: [...s.vendors, newVendor],
      globalActivity: [{ ...event, entityTitle: newVendor.name }, ...s.globalActivity].slice(0, 500),
    }));
  },

  updateEvidenceRequestStatus: (auditId, requestId, status) => {
    const event = makeEvent(auditId, "audit", "updated", `Evidence request status changed to ${status}`);
    set((s) => ({
      audits: s.audits.map((a) =>
        a.id === auditId
          ? {
              ...a,
              updatedAt: new Date().toISOString(),
              activity: [...a.activity, event],
              evidenceRequests: a.evidenceRequests.map((er) =>
                er.id === requestId ? { ...er, status } : er
              ),
            }
          : a
      ),
      globalActivity: [{ ...event, entityTitle: s.audits.find((a) => a.id === auditId)?.name ?? auditId }, ...s.globalActivity].slice(0, 500),
    }));
  },

  updateIncidentState: (id, state) => {
    const event = makeEvent(id, "incident", "status_changed", `State changed to ${state}`);
    set((s) => ({
      incidents: s.incidents.map((i) =>
        i.id === id ? { ...i, state, updatedAt: new Date().toISOString(), activity: [...i.activity, event] } : i
      ),
      globalActivity: [{ ...event, entityTitle: s.incidents.find((i) => i.id === id)?.title ?? id }, ...s.globalActivity].slice(0, 500),
    }));
  },

  updatePolicyState: (id, state) => {
    const event = makeEvent(id, "policy", "status_changed", `State changed to ${state}`);
    set((s) => ({
      policies: s.policies.map((p) =>
        p.id === id ? { ...p, state, updatedAt: new Date().toISOString(), activity: [...p.activity, event] } : p
      ),
      globalActivity: [{ ...event, entityTitle: s.policies.find((p) => p.id === id)?.title ?? id }, ...s.globalActivity].slice(0, 500),
    }));
  },

  updateTaskState: (id, state) => {
    const event = makeEvent(id, "task", "status_changed", `State changed to ${state}`);
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === id ? { ...t, state, updatedAt: new Date().toISOString(), activity: [...t.activity, event] } : t
      ),
      globalActivity: [{ ...event, entityTitle: s.tasks.find((t) => t.id === id)?.title ?? id }, ...s.globalActivity].slice(0, 500),
    }));
  },

  addTask: (taskData) => {
    const newTask: Task = {
      ...taskData,
      id: `TSK-${String(Math.floor(Math.random() * 900 + 100))}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activity: [],
    };
    const event = makeEvent(newTask.id, "task", "created", `Task created`);
    newTask.activity = [event];
    set((s) => ({
      tasks: [...s.tasks, newTask],
      globalActivity: [{ ...event, entityTitle: newTask.title }, ...s.globalActivity].slice(0, 500),
    }));
  },

  selectFailingControls: () => get().controls.filter((c) => c.status === "failing"),
  selectMyTasks: (personId) => get().tasks.filter((t) => t.assigneeId === personId),
  selectControlsByFramework: (key) => get().controls.filter((c) => c.frameworks.includes(key)),
  selectExpiringEvidence: () => {
    const soon = new Date(Date.now() + 30 * 86400000);
    return get().evidence.filter((e) => {
      if (!e.expiresAt) return false;
      return new Date(e.expiresAt) <= soon && e.status !== "expired";
    });
  },
  selectHighRisks: () => get().risks.filter((r) => r.severity === "critical" || r.severity === "high"),
}));
