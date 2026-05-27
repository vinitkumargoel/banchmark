import { create } from 'zustand';
import type {
  ActivityEvent,
  Control,
  ControlStatus,
  Evidence,
  Framework,
  ID,
  Incident,
  Notification,
  Person,
  Risk,
  RiskStatus,
  TaskItem,
  TaskState,
  TaskItem as Task,
  FrameworkKey,
  Audit,
  Vendor,
  VendorTier,
  Policy,
  Training,
} from '@/types/domain';
import { domainData } from '@/data/catalog';

type EntityCollections = {
  controls: Record<ID, Control>;
  evidence: Record<ID, Evidence>;
  risks: Record<ID, Risk>;
  vendors: Record<ID, Vendor>;
  audits: Record<ID, Audit>;
  incidents: Record<ID, Incident>;
  policies: Record<ID, Policy>;
  trainings: Record<ID, Training>;
  people: Record<ID, Person>;
  frameworks: Record<FrameworkKey, Framework>;
  tasks: Record<ID, TaskItem>;
  activity: ActivityEvent[];
};

const initial: EntityCollections = {
  controls: Object.fromEntries(domainData.controls.map((item) => [item.id, item])),
  evidence: Object.fromEntries(domainData.evidence.map((item) => [item.id, item])),
  risks: Object.fromEntries(domainData.risks.map((item) => [item.id, item])),
  vendors: Object.fromEntries(domainData.vendors.map((item) => [item.id, item])),
  audits: Object.fromEntries(domainData.audits.map((item) => [item.id, item])),
  incidents: Object.fromEntries(domainData.incidents.map((item) => [item.id, item])),
  policies: Object.fromEntries(domainData.policies.map((item) => [item.id, item])),
  trainings: Object.fromEntries(domainData.trainings.map((item) => [item.id, item])),
  people: Object.fromEntries(domainData.people.map((item) => [item.id, item])),
  frameworks: domainData.frameworks as Record<FrameworkKey, Framework>,
  tasks: Object.fromEntries(domainData.tasks.map((item) => [item.id, item])),
  activity: domainData.activity,
};

interface DraftRisk {
  id: ID;
  title?: string;
  description?: string;
  treatmentType?: Risk['treatmentType'];
  ownerId?: ID;
  likelihood?: Risk['likelihood'];
  impact?: Risk['impact'];
  framework?: FrameworkKey;
}

export interface EntitiesState extends EntityCollections {
  riskDraft: DraftRisk | null;
  selectControlsByFramework: (framework: FrameworkKey) => Control[];
  selectFailingControls: () => Control[];
  selectMyTasks: (personId: ID) => TaskItem[];
  appendActivity: (entityType: string, entityId: ID, message: string, actorId: ID) => void;
  updateControlOwner: (controlId: ID, ownerId: ID, actorId: ID) => void;
  updateControlNextReview: (controlId: ID, nextReview: string, actorId: ID) => void;
  setControlStatus: (controlId: ID, status: ControlStatus, actorId: ID) => void;
  addControlComment: (controlId: ID, actorId: ID, message: string) => void;
  createControl: (control: Omit<Control, 'activity' | 'evidenceCount'>) => void;
  bulkUpdateControls: (ids: ID[], ownerId: ID, actorId: ID) => void;
  markControlsNeedsReview: (ids: ID[], actorId: ID) => void;
  archiveControls: (ids: ID[]) => void;
  saveRiskDraft: (draft: DraftRisk) => void;
  clearRiskDraft: () => void;
  createRiskFromDraft: (draft: DraftRisk, actorId: ID) => void;
  createRisk: (risk: Risk) => void;
  moveTaskState: (taskId: ID, state: TaskState) => void;
  moveTaskColumn: (taskId: ID, state: TaskState) => void;
  moveVendor: () => void;
  updateVendorQuestionnaire: (vendorId: ID, percent: number, actorId: ID) => void;
  updateAuditEvidenceStatus: (auditId: ID, requestId: ID, status: Audit['evidenceRequests'][number]['type'], actorId: ID) => void;
  moveAuditTimeline: (auditId: ID, requestId: ID, status: Audit['evidenceRequests'][number]['type'], actorId: ID) => void;
  createTask: (task: Omit<TaskItem, 'activity'>) => void;
  setTaskState: (taskId: ID, state: TaskState) => void;
  addCommentToRisk: (riskId: ID, actorId: ID, message: string) => void;
}

export const useEntitiesStore = create<EntitiesState>((set, get) => ({
  ...initial,
  riskDraft: null,
  selectControlsByFramework: (framework) =>
    Object.values(get().controls).filter((control) =>
      control.framework_requirements.some((requirement) => requirement.frameworkId === framework),
    ),
  selectFailingControls: () =>
    Object.values(get().controls).filter((control) => control.status === 'failing'),
  selectMyTasks: (personId) =>
    Object.values(get().tasks)
      .filter((task) => task.ownerId === personId)
      .slice(0, 8),
  appendActivity: (entityType, entityId, message, actorId) => {
    const event: ActivityEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
      actorId,
      message,
      action: message,
      entityType,
      entityId,
    };

    set((state) => {
      const entity =
        (state.controls[entityId] as Control | undefined) ||
        (state.risks[entityId] as Risk | undefined) ||
        (state.vendors[entityId] as Vendor | undefined) ||
        (state.audits[entityId] as Audit | undefined) ||
        (state.incidents[entityId] as Incident | undefined) ||
        (state.policies[entityId] as Policy | undefined) ||
        (state.trainings[entityId] as Training | undefined) ||
        (state.tasks[entityId] as TaskItem | undefined);
      if (!entity) {
        return { activity: [event, ...state.activity] };
      }
      const updated = { ...entity, activity: [...entity.activity, event], updatedAt: event.timestamp };
      return {
        activity: [event, ...state.activity],
        controls:
          entityType === 'control' ? { ...state.controls, [entityId]: updated as Control } : state.controls,
        risks: entityType === 'risk' ? { ...state.risks, [entityId]: updated as Risk } : state.risks,
        vendors: entityType === 'vendor' ? { ...state.vendors, [entityId]: updated as Vendor } : state.vendors,
        audits: entityType === 'audit' ? { ...state.audits, [entityId]: updated as Audit } : state.audits,
        incidents: entityType === 'incident' ? { ...state.incidents, [entityId]: updated as Incident } : state.incidents,
        policies: entityType === 'policy' ? { ...state.policies, [entityId]: updated as Policy } : state.policies,
        trainings: entityType === 'training' ? { ...state.trainings, [entityId]: updated as Training } : state.trainings,
        tasks: entityType === 'task' ? { ...state.tasks, [entityId]: updated as TaskItem } : state.tasks,
      };
    });
  },
  updateControlOwner: (controlId, ownerId, actorId) => {
    const state = get();
    const control = state.controls[controlId];
    if (!control) {
      return;
    }
    set((prev) => ({
      controls: {
        ...prev.controls,
        [controlId]: {
          ...control,
          ownerId,
          updatedAt: new Date().toISOString(),
        },
      },
    }));
    get().appendActivity('control', controlId, `Owner changed to ${ownerId}`, actorId);
  },
  updateControlNextReview: (controlId, nextReview, actorId) => {
    const control = get().controls[controlId];
    if (!control) {
      return;
    }
    set((prev) => ({
      controls: {
        ...prev.controls,
        [controlId]: { ...control, nextReview, updatedAt: new Date().toISOString() },
      },
    }));
    get().appendActivity('control', controlId, `Next review set to ${nextReview}`, actorId);
  },
  setControlStatus: (controlId, status, actorId) => {
    const control = get().controls[controlId];
    if (!control) {
      return;
    }
    set((prev) => ({
      controls: {
        ...prev.controls,
        [controlId]: { ...control, status, updatedAt: new Date().toISOString() },
      },
    }));
    get().appendActivity('control', controlId, `Status updated to ${status}`, actorId);
  },
  addControlComment: (controlId, actorId, message) => {
    const comments = message;
    get().appendActivity('control', controlId, `Comment added: ${comments}`, actorId);
  },
  createControl: (control) => {
    const id = `CTL-${String(Object.keys(get().controls).length + 1).padStart(5, '0')}`;
    const created = {
      ...control,
      id,
      evidenceCount: 0,
      activity: [],
    };
    set((prev) => ({
      controls: { ...prev.controls, [id]: created },
      activity: [
        {
          id: `evt-${Date.now()}-${Math.random()}`,
          timestamp: new Date().toISOString(),
          actorId: control.createdBy,
          message: 'Control created',
          action: 'Control created',
          entityType: 'control',
          entityId: id,
        },
        ...prev.activity,
      ],
    }));
  },
  bulkUpdateControls: (ids, ownerId, actorId) => {
    set((prev) => {
      const next: Record<string, Control> = { ...prev.controls };
      for (const id of ids) {
        const control = next[id];
        if (control) {
          next[id] = { ...control, ownerId, updatedAt: new Date().toISOString() };
          prev.activity = [
            {
              id: `evt-${Date.now()}-${Math.random()}`,
              timestamp: new Date().toISOString(),
              actorId,
              message: `Owner reassigned to ${ownerId}`,
              action: 'Owner reassigned',
              entityType: 'control',
              entityId: id,
            },
            ...prev.activity,
          ];
        }
      }
      return { controls: next, activity: [...prev.activity] };
    });
  },
  markControlsNeedsReview: (ids, actorId) => {
    set((prev) => {
      const next = { ...prev.controls };
      const event: ActivityEvent = {
        id: `evt-${Date.now()}-${Math.random()}`,
        timestamp: new Date().toISOString(),
        actorId,
        message: 'Status set to needs_review',
        action: 'Status update',
        entityType: 'control',
        entityId: ids[0] ?? 'unknown',
      };
      for (const id of ids) {
        const control = next[id];
        if (control) {
          next[id] = { ...control, status: 'needs_review', updatedAt: new Date().toISOString() };
        }
      }
      return {
        controls: next,
        activity: [...(ids.length ? [event] : []), ...prev.activity],
      };
    });
  },
  archiveControls: (ids) => {
    set((prev) => {
      const next = { ...prev.controls };
      for (const id of ids) {
        delete next[id];
      }
      return { controls: next };
    });
  },
  saveRiskDraft: (draft) => set({ riskDraft: draft }),
  clearRiskDraft: () => set({ riskDraft: null }),
  createRiskFromDraft: (draft, actorId) => {
    const risk: Risk = {
      id: draft.id || `RISK-${String(Object.keys(get().risks).length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: actorId,
      activity: [],
      title: draft.title || 'New risk',
      ownerId: draft.ownerId || 'person-01',
      likelihood: draft.likelihood || 2,
      impact: draft.impact || 2,
      inherentScore: (draft.likelihood || 2) * (draft.impact || 2),
      residualScore: Math.max(1, ((draft.likelihood || 2) * (draft.impact || 2)) - 2),
      treatmentType: draft.treatmentType || 'Mitigate',
      linkedControls: [],
      status: 'identified',
      framework: draft.framework || 'soc2',
      nextReview: new Date().toISOString(),
    };
    set((prev) => ({
      risks: { ...prev.risks, [risk.id]: risk },
      riskDraft: null,
      activity: [
        {
          id: `evt-${Date.now()}-${Math.random()}`,
          timestamp: new Date().toISOString(),
          actorId,
          message: 'Risk created from wizard',
          action: 'Create risk',
          entityType: 'risk',
          entityId: risk.id,
        },
        ...prev.activity,
      ],
    }));
  },
  createRisk: (risk) => {
    set((prev) => ({
      risks: { ...prev.risks, [risk.id]: risk },
      activity: [
        {
          id: `evt-${Date.now()}-${Math.random()}`,
          timestamp: new Date().toISOString(),
          actorId: risk.createdBy,
          message: 'Risk created',
          action: 'Create risk',
          entityType: 'risk',
          entityId: risk.id,
        },
        ...prev.activity,
      ],
    }));
  },
  moveTaskState: (taskId, state) => {
    const task = get().tasks[taskId];
    if (!task) {
      return;
    }
    set((prev) => ({
      tasks: { ...prev.tasks, [taskId]: { ...task, state, updatedAt: new Date().toISOString() } },
      activity: [
        {
          id: `evt-${Date.now()}-${Math.random()}`,
          timestamp: new Date().toISOString(),
          actorId: task.ownerId,
          message: `Task moved to ${state}`,
          action: 'Task moved',
          entityType: 'task',
          entityId: taskId,
        },
        ...prev.activity,
      ],
    }));
  },
  moveTaskColumn: (taskId, state) => get().moveTaskState(taskId, state),
  moveVendor: () => {
    return;
  },
  updateVendorQuestionnaire: (vendorId, percent, actorId) => {
    const vendor = get().vendors[vendorId];
    if (!vendor) {
      return;
    }
    set((prev) => ({
      vendors: {
        ...prev.vendors,
        [vendorId]: { ...vendor, questionnaireCompletion: percent, updatedAt: new Date().toISOString() },
      },
    }));
    get().appendActivity('vendor', vendorId, `Questionnaire set to ${percent}%`, actorId);
  },
  updateAuditEvidenceStatus: (auditId, requestId, status, actorId) => {
    const audit = get().audits[auditId];
    if (!audit) {
      return;
    }
    const nextRequests = audit.evidenceRequests.map((request) =>
      request.id === requestId ? { ...request, type: status } : request,
    );
    set((prev) => ({
      audits: { ...prev.audits, [auditId]: { ...audit, evidenceRequests: nextRequests } },
    }));
    get().appendActivity('audit', auditId, `Evidence request ${requestId} moved to ${status}`, actorId);
  },
  moveAuditTimeline: (auditId, requestId, status, actorId) =>
    get().updateAuditEvidenceStatus(auditId, requestId, status, actorId),
  createTask: (task) => {
    const id = task.id ?? `task-${String(Object.keys(get().tasks).length + 1).padStart(4, '0')}`;
    set((prev) => ({
      tasks: {
        ...prev.tasks,
        [id]: {
          ...task,
          id,
          activity: [],
        },
      },
      activity: [
        {
          id: `evt-${Date.now()}-${Math.random()}`,
          timestamp: new Date().toISOString(),
          actorId: task.createdBy,
          message: 'Task created',
          action: 'Create task',
          entityType: 'task',
          entityId: id,
        },
        ...prev.activity,
      ],
    }));
  },
  setTaskState: (taskId, state) => get().moveTaskState(taskId, state),
  addCommentToRisk: (riskId, actorId, message) =>
    get().appendActivity('risk', riskId, `Risk comment: ${message}`, actorId),
}));
