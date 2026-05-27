// file: src/stores/entitiesStore.ts
import { create } from "zustand";
import type { ActivityEvent, ID } from "@/types/core";
import type { Control } from "@/types/controls";
import type { Evidence } from "@/types/evidence";
import type { Risk } from "@/types/risks";
import type { Vendor } from "@/types/vendors";
import type { Audit } from "@/types/audits";
import type { Incident } from "@/types/incidents";
import type { Policy } from "@/types/policies";
import type { Training } from "@/types/trainings";
import type { Task } from "@/types/tasks";
import type { Person } from "@/types/people";
import type { Framework } from "@/types/frameworks";
import type { ControlStatus, EvidenceRequestStatus, RiskStatus, TaskState } from "@/types/enums";
import { dataset } from "@/data/dataset";
import { activityEvent, commentId } from "@/data/activity-util";
import { buildControl, buildRisk, buildVendor, type NewControlInput, type NewRiskInput, type NewVendorInput } from "./factories";

type ControlPatch = Partial<Pick<Control, "status" | "ownerId" | "nextReview" | "lastReviewed">>;
const nowISO = (): string => new Date().toISOString();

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
  currentUserId: ID;

  setControlStatus: (id: ID, status: ControlStatus) => void;
  setControlOwner: (id: ID, ownerId: ID) => void;
  setControlNextReview: (id: ID, nextReview: string) => void;
  addControlComment: (id: ID, body: string, mentions: ID[]) => void;
  bulkPatchControls: (ids: ID[], patch: ControlPatch, verb: string) => void;
  addControl: (input: NewControlInput) => ID;
  addRisk: (input: NewRiskInput) => ID;
  setRiskStatus: (id: ID, status: RiskStatus) => void;
  toggleMitigatingAction: (riskId: ID, actionId: ID) => void;
  addRiskComment: (id: ID, body: string, mentions: ID[]) => void;
  moveTask: (id: ID, state: TaskState) => void;
  addVendor: (input: NewVendorInput) => ID;
  setEvidenceRequestStatus: (auditId: ID, reqId: ID, status: EvidenceRequestStatus) => void;
}

export const useEntitiesStore = create<EntitiesState>((set, get) => ({
  controls: dataset.controls,
  evidence: dataset.evidence,
  risks: dataset.risks,
  vendors: dataset.vendors,
  audits: dataset.audits,
  incidents: dataset.incidents,
  policies: dataset.policies,
  trainings: dataset.trainings,
  tasks: dataset.tasks,
  people: dataset.people,
  frameworks: dataset.frameworks,
  activity: dataset.activity,
  currentUserId: dataset.currentUserId,

  setControlStatus: (id, status) =>
    set((s) => {
      const c = s.controls.find((x) => x.id === id);
      if (!c) return s;
      const e = activityEvent("status_changed", s.currentUserId, nowISO(), `set ${c.code} to ${status.replace("_", " ")}`, "control", id, c.code);
      return {
        controls: s.controls.map((x) => (x.id === id ? { ...x, status, updatedAt: e.at, activity: [...x.activity, e] } : x)),
        activity: [e, ...s.activity],
      };
    }),

  setControlOwner: (id, ownerId) =>
    set((s) => {
      const c = s.controls.find((x) => x.id === id);
      if (!c) return s;
      const e = activityEvent("assigned", s.currentUserId, nowISO(), `reassigned ${c.code}`, "control", id, c.code);
      return {
        controls: s.controls.map((x) => (x.id === id ? { ...x, ownerId, updatedAt: e.at, activity: [...x.activity, e] } : x)),
        activity: [e, ...s.activity],
      };
    }),

  setControlNextReview: (id, nextReview) =>
    set((s) => {
      const c = s.controls.find((x) => x.id === id);
      if (!c) return s;
      const e = activityEvent("updated", s.currentUserId, nowISO(), `updated next review for ${c.code}`, "control", id, c.code);
      return {
        controls: s.controls.map((x) => (x.id === id ? { ...x, nextReview, updatedAt: e.at, activity: [...x.activity, e] } : x)),
        activity: [e, ...s.activity],
      };
    }),

  addControlComment: (id, body, mentions) =>
    set((s) => {
      const c = s.controls.find((x) => x.id === id);
      if (!c) return s;
      const comment = { id: commentId(), authorId: s.currentUserId, body, mentions, createdAt: nowISO() };
      const e = activityEvent("commented", s.currentUserId, comment.createdAt, `commented on ${c.code}`, "control", id, c.code);
      return {
        controls: s.controls.map((x) => (x.id === id ? { ...x, comments: [...x.comments, comment], activity: [...x.activity, e] } : x)),
        activity: [e, ...s.activity],
      };
    }),

  bulkPatchControls: (ids, patch, verb) =>
    set((s) => {
      const at = nowISO();
      const idset = new Set(ids);
      const events: ActivityEvent[] = [];
      const controls = s.controls.map((c) => {
        if (!idset.has(c.id)) return c;
        const e = activityEvent("updated", s.currentUserId, at, `${verb} ${c.code}`, "control", c.id, c.code);
        events.push(e);
        return { ...c, ...patch, updatedAt: at, activity: [...c.activity, e] };
      });
      return { controls, activity: [...events, ...s.activity] };
    }),

  addControl: (input) => {
    const c = buildControl(input, get().currentUserId);
    set((s) => ({ controls: [c, ...s.controls], activity: [...c.activity, ...s.activity] }));
    return c.id;
  },

  addRisk: (input) => {
    const r = buildRisk(input, get().currentUserId);
    set((s) => ({ risks: [r, ...s.risks], activity: [...r.activity, ...s.activity] }));
    return r.id;
  },

  setRiskStatus: (id, status) =>
    set((s) => {
      const r = s.risks.find((x) => x.id === id);
      if (!r) return s;
      const e = activityEvent("status_changed", s.currentUserId, nowISO(), `moved ${r.code} to ${status}`, "risk", id, r.code);
      return {
        risks: s.risks.map((x) => (x.id === id ? { ...x, status, updatedAt: e.at, activity: [...x.activity, e] } : x)),
        activity: [e, ...s.activity],
      };
    }),

  toggleMitigatingAction: (riskId, actionId) =>
    set((s) => ({
      risks: s.risks.map((r) =>
        r.id !== riskId ? r : { ...r, mitigatingActions: r.mitigatingActions.map((a) => (a.id === actionId ? { ...a, done: !a.done } : a)) },
      ),
    })),

  addRiskComment: (id, body, mentions) =>
    set((s) => {
      const r = s.risks.find((x) => x.id === id);
      if (!r) return s;
      const comment = { id: commentId(), authorId: s.currentUserId, body, mentions, createdAt: nowISO() };
      const e = activityEvent("commented", s.currentUserId, comment.createdAt, `commented on ${r.code}`, "risk", id, r.code);
      return {
        risks: s.risks.map((x) => (x.id === id ? { ...x, comments: [...x.comments, comment], activity: [...x.activity, e] } : x)),
        activity: [e, ...s.activity],
      };
    }),

  moveTask: (id, state) =>
    set((s) => {
      const t = s.tasks.find((x) => x.id === id);
      if (!t || t.state === state) return s;
      const e = activityEvent("status_changed", s.currentUserId, nowISO(), `moved ${t.code} to ${state.replace("_", " ")}`, "task", id, t.code);
      return {
        tasks: s.tasks.map((x) => (x.id === id ? { ...x, state, updatedAt: e.at, activity: [...x.activity, e] } : x)),
        activity: [e, ...s.activity],
      };
    }),

  addVendor: (input) => {
    const v = buildVendor(input, get().currentUserId);
    set((s) => ({ vendors: [v, ...s.vendors], activity: [...v.activity, ...s.activity] }));
    return v.id;
  },

  setEvidenceRequestStatus: (auditId, reqId, status) =>
    set((s) => {
      const a = s.audits.find((x) => x.id === auditId);
      if (!a) return s;
      const e = activityEvent("updated", s.currentUserId, nowISO(), `updated an evidence request on ${a.code}`, "audit", auditId, a.code);
      return {
        audits: s.audits.map((x) =>
          x.id !== auditId ? x : { ...x, evidenceRequests: x.evidenceRequests.map((r) => (r.id === reqId ? { ...r, status } : r)), activity: [...x.activity, e] },
        ),
        activity: [e, ...s.activity],
      };
    }),
}));
