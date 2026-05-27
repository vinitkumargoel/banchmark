import { create } from 'zustand';
import type {
  Control, Evidence, Risk, Vendor, Audit, Incident,
  Policy, Training, Task, Person, Framework, ActivityEvent,
} from '../types';
import {
  people as seedPeople,
  frameworks as seedFrameworks,
  controls as seedControls,
  evidence as seedEvidence,
  risks as seedRisks,
  vendors as seedVendors,
  audits as seedAudits,
  incidents as seedIncidents,
  policies as seedPolicies,
  trainings as seedTrainings,
  tasks as seedTasks,
  activity as seedActivity,
} from '../data';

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
}

interface EntitiesActions {
  updateControl: (id: string, updates: Partial<Control>) => void;
  updateEvidence: (id: string, updates: Partial<Evidence>) => void;
  updateRisk: (id: string, updates: Partial<Risk>) => void;
  updateVendor: (id: string, updates: Partial<Vendor>) => void;
  updateAudit: (id: string, updates: Partial<Audit>) => void;
  updateIncident: (id: string, updates: Partial<Incident>) => void;
  updatePolicy: (id: string, updates: Partial<Policy>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  createControl: (control: Control) => void;
  createRisk: (risk: Risk) => void;
  createVendor: (vendor: Vendor) => void;
}

function appendActivity(
  entityActivity: ActivityEvent[],
  globalActivity: ActivityEvent[],
  event: Omit<ActivityEvent, 'id' | 'timestamp'>,
): { entityActivity: ActivityEvent[]; globalActivity: ActivityEvent[] } {
  const newEvent: ActivityEvent = {
    ...event,
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    timestamp: new Date().toISOString(),
  };
  return {
    entityActivity: [newEvent, ...entityActivity],
    globalActivity: [newEvent, ...globalActivity],
  };
}

export const useEntitiesStore = create<EntitiesState & EntitiesActions>()((set, get) => ({
  controls: seedControls,
  evidence: seedEvidence,
  risks: seedRisks,
  vendors: seedVendors,
  audits: seedAudits,
  incidents: seedIncidents,
  policies: seedPolicies,
  trainings: seedTrainings,
  tasks: seedTasks,
  people: seedPeople,
  frameworks: seedFrameworks,
  activity: seedActivity,

  updateControl: (id, updates) => {
    const state = get();
    const control = state.controls.find((c) => c.id === id);
    if (!control) return;
    const { entityActivity, globalActivity } = appendActivity(
      control.activity,
      state.activity,
      { entityType: 'control', entityId: id, action: 'Updated control', actorId: 'p1' },
    );
    set({
      controls: state.controls.map((c) =>
        c.id === id ? { ...c, ...updates, activity: entityActivity, updatedAt: new Date().toISOString() } : c,
      ),
      activity: globalActivity,
    });
  },

  updateEvidence: (id, updates) => {
    const state = get();
    const ev = state.evidence.find((e) => e.id === id);
    if (!ev) return;
    const { entityActivity, globalActivity } = appendActivity(
      ev.activity,
      state.activity,
      { entityType: 'evidence', entityId: id, action: 'Updated evidence', actorId: 'p1' },
    );
    set({
      evidence: state.evidence.map((e) =>
        e.id === id ? { ...e, ...updates, activity: entityActivity, updatedAt: new Date().toISOString() } : e,
      ),
      activity: globalActivity,
    });
  },

  updateRisk: (id, updates) => {
    const state = get();
    const risk = state.risks.find((r) => r.id === id);
    if (!risk) return;
    const { entityActivity, globalActivity } = appendActivity(
      risk.activity,
      state.activity,
      { entityType: 'risk', entityId: id, action: 'Updated risk', actorId: 'p1' },
    );
    set({
      risks: state.risks.map((r) =>
        r.id === id ? { ...r, ...updates, activity: entityActivity, updatedAt: new Date().toISOString() } : r,
      ),
      activity: globalActivity,
    });
  },

  updateVendor: (id, updates) => {
    const state = get();
    const vendor = state.vendors.find((v) => v.id === id);
    if (!vendor) return;
    const { entityActivity, globalActivity } = appendActivity(
      vendor.activity,
      state.activity,
      { entityType: 'vendor', entityId: id, action: 'Updated vendor', actorId: 'p1' },
    );
    set({
      vendors: state.vendors.map((v) =>
        v.id === id ? { ...v, ...updates, activity: entityActivity, updatedAt: new Date().toISOString() } : v,
      ),
      activity: globalActivity,
    });
  },

  updateAudit: (id, updates) => {
    const state = get();
    const audit = state.audits.find((a) => a.id === id);
    if (!audit) return;
    const { entityActivity, globalActivity } = appendActivity(
      audit.activity,
      state.activity,
      { entityType: 'audit', entityId: id, action: 'Updated audit', actorId: 'p1' },
    );
    set({
      audits: state.audits.map((a) =>
        a.id === id ? { ...a, ...updates, activity: entityActivity, updatedAt: new Date().toISOString() } : a,
      ),
      activity: globalActivity,
    });
  },

  updateIncident: (id, updates) => {
    const state = get();
    const inc = state.incidents.find((i) => i.id === id);
    if (!inc) return;
    const { entityActivity, globalActivity } = appendActivity(
      inc.activity,
      state.activity,
      { entityType: 'incident', entityId: id, action: 'Updated incident', actorId: 'p1' },
    );
    set({
      incidents: state.incidents.map((i) =>
        i.id === id ? { ...i, ...updates, activity: entityActivity, updatedAt: new Date().toISOString() } : i,
      ),
      activity: globalActivity,
    });
  },

  updatePolicy: (id, updates) => {
    const state = get();
    const policy = state.policies.find((p) => p.id === id);
    if (!policy) return;
    const { entityActivity, globalActivity } = appendActivity(
      policy.activity,
      state.activity,
      { entityType: 'policy', entityId: id, action: 'Updated policy', actorId: 'p1' },
    );
    set({
      policies: state.policies.map((p) =>
        p.id === id ? { ...p, ...updates, activity: entityActivity, updatedAt: new Date().toISOString() } : p,
      ),
      activity: globalActivity,
    });
  },

  updateTask: (id, updates) => {
    const state = get();
    const task = state.tasks.find((t) => t.id === id);
    if (!task) return;
    const { entityActivity, globalActivity } = appendActivity(
      task.activity,
      state.activity,
      { entityType: 'task', entityId: id, action: 'Updated task', actorId: 'p1' },
    );
    set({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, ...updates, activity: entityActivity, updatedAt: new Date().toISOString() } : t,
      ),
      activity: globalActivity,
    });
  },

  createControl: (control) => {
    const state = get();
    const { entityActivity, globalActivity } = appendActivity(
      [],
      state.activity,
      { entityType: 'control', entityId: control.id, action: 'Created control', actorId: 'p1' },
    );
    set({
      controls: [{ ...control, activity: entityActivity }, ...state.controls],
      activity: globalActivity,
    });
  },

  createRisk: (risk) => {
    const state = get();
    const { entityActivity, globalActivity } = appendActivity(
      [],
      state.activity,
      { entityType: 'risk', entityId: risk.id, action: 'Created risk', actorId: 'p1' },
    );
    set({
      risks: [{ ...risk, activity: entityActivity }, ...state.risks],
      activity: globalActivity,
    });
  },

  createVendor: (vendor) => {
    const state = get();
    const { entityActivity, globalActivity } = appendActivity(
      [],
      state.activity,
      { entityType: 'vendor', entityId: vendor.id, action: 'Created vendor', actorId: 'p1' },
    );
    set({
      vendors: [{ ...vendor, activity: entityActivity }, ...state.vendors],
      activity: globalActivity,
    });
  },
}));

// Memoized selectors
export const selectFailingControls = (state: EntitiesState) =>
  state.controls.filter((c) => c.status === 'failing');

export const selectMyTasks = (personId: string) => (state: EntitiesState) =>
  state.tasks.filter((t) => t.assigneeId === personId);

export const selectControlsByFramework = (frameworkKey: string) => (state: EntitiesState) =>
  state.controls.filter((c) =>
    c.frameworkRequirements.some((fr) => fr.frameworkKey === frameworkKey),
  );
