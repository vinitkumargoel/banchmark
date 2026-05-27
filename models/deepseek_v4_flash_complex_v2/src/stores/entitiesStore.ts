/* file: src/stores/entitiesStore.ts */

import { create } from 'zustand';
import type {
  Control, Evidence, Risk, Vendor, Audit, Incident,
  Policy, Training, Task, Person, Framework, ActivityEvent, ID,
} from '../types/index.ts';
import {
  people as seedPeople, frameworks as seedFrameworks, controls as seedControls,
  evidence as seedEvidence, risks as seedRisks, vendors as seedVendors,
  audits as seedAudits, incidents as seedIncidents, policies as seedPolicies,
  trainings as seedTrainings, tasks as seedTasks,
} from '../data/index.ts';

interface EntitiesState {
  people: Person[];
  frameworks: Framework[];
  controls: Control[];
  evidence: Evidence[];
  risks: Risk[];
  vendors: Vendor[];
  audits: Audit[];
  incidents: Incident[];
  policies: Policy[];
  trainings: Training[];
  tasks: Task[];
  activity: ActivityEvent[];

  // Mutation actions
  updateControl: (id: ID, updates: Partial<Control>) => void;
  addControl: (control: Control) => void;
  updateRisk: (id: ID, updates: Partial<Risk>) => void;
  addRisk: (risk: Risk) => void;
  updateVendor: (id: ID, updates: Partial<Vendor>) => void;
  addVendor: (vendor: Vendor) => void;
  updateTask: (id: ID, updates: Partial<Task>) => void;
  addTask: (task: Task) => void;
  addComment: (entityType: string, entityId: ID, comment: { id: string; authorId: string; body: string; mentions: string[]; entityType: string; entityId: string }) => void;

  // Activity
  appendActivity: (event: ActivityEvent) => void;
}

let activityCounter = 0;
function makeActivity(action: ActivityEvent['action'], actorId: ID, entityId: ID, entityType: string, description: string): ActivityEvent {
  activityCounter++;
  return {
    id: `ACT-${String(activityCounter).padStart(6, '0')}`,
    action, actorId, entityId, entityType, description,
    timestamp: new Date().toISOString(),
  };
}

export const useEntitiesStore = create<EntitiesState>()((set) => ({
  people: seedPeople,
  frameworks: seedFrameworks,
  controls: seedControls,
  evidence: seedEvidence,
  risks: seedRisks,
  vendors: seedVendors,
  audits: seedAudits,
  incidents: seedIncidents,
  policies: seedPolicies,
  trainings: seedTrainings,
  tasks: seedTasks,
  activity: [],

  updateControl: (id, updates) => set((s) => ({
    controls: s.controls.map((c) =>
      c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c,
    ),
  })),

  addControl: (control) => set((s) => ({ controls: [...s.controls, control] })),

  updateRisk: (id, updates) => set((s) => ({
    risks: s.risks.map((r) => (r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r)),
  })),

  addRisk: (risk) => set((s) => ({ risks: [...s.risks, risk] })),

  updateVendor: (id, updates) => set((s) => ({
    vendors: s.vendors.map((v) => (v.id === id ? { ...v, ...updates, updatedAt: new Date().toISOString() } : v)),
  })),

  addVendor: (vendor) => set((s) => ({ vendors: [...s.vendors, vendor] })),

  updateTask: (id, updates) => set((s) => ({
    tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t)),
  })),

  addTask: (task) => set((s) => ({ tasks: [...s.tasks, task] })),

  addComment: (entityType, entityId, comment) => {
    const event = makeActivity('comment_added', comment.authorId, entityId, entityType, `Added a comment on ${entityType} ${entityId}`);
    set((s) => ({ activity: [event, ...s.activity] }));
  },

  appendActivity: (event) => set((s) => ({ activity: [event, ...s.activity] })),
}));

/* ── Selectors ── */
export const selectFailingControls = () =>
  useEntitiesStore.getState().controls.filter((c) => c.status === 'failing');

export const selectMyTasks = (personId: ID) =>
  useEntitiesStore.getState().tasks
    .filter((t) => t.assigneeId === personId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

export const selectControlsByFramework = (key: string) =>
  useEntitiesStore.getState().controls.filter((c) => c.frameworkKey === key);

export const selectEntityById = (type: string, id: ID) => {
  const s = useEntitiesStore.getState();
  switch (type) {
    case 'control': return s.controls.find((e) => e.id === id);
    case 'risk': return s.risks.find((e) => e.id === id);
    case 'vendor': return s.vendors.find((e) => e.id === id);
    case 'audit': return s.audits.find((e) => e.id === id);
    case 'incident': return s.incidents.find((e) => e.id === id);
    case 'policy': return s.policies.find((e) => e.id === id);
    case 'training': return s.trainings.find((e) => e.id === id);
    case 'task': return s.tasks.find((e) => e.id === id);
    case 'evidence': return s.evidence.find((e) => e.id === id);
    default: return undefined;
  }
};

export const selectControlsByIds = (ids: ID[]) => {
  const all = useEntitiesStore.getState().controls;
  return ids.map((id) => all.find((c) => c.id === id)).filter(Boolean);
};