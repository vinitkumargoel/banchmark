export type ID = string;
export type ISO = string;

export type FrameworkKey =
  | 'soc2'
  | 'iso27001'
  | 'hipaa'
  | 'gdpr'
  | 'pci_dss';

export type DensityMode = 'compact' | 'comfortable';
export type ThemeMode = 'light' | 'dark' | 'system';

export type ControlStatus =
  | 'not_started'
  | 'in_progress'
  | 'implemented'
  | 'needs_review'
  | 'failing';

export type EvidenceStatus =
  | 'current'
  | 'expiring_soon'
  | 'expired'
  | 'missing';

export type RiskStatus =
  | 'identified'
  | 'assessed'
  | 'mitigating'
  | 'accepted'
  | 'closed';

export type VendorTier = 'critical' | 'high' | 'medium' | 'low';

export type AuditState =
  | 'scoping'
  | 'fieldwork'
  | 'remediation'
  | 'issued'
  | 'closed';

export type IncidentSeverity = 'sev1' | 'sev2' | 'sev3' | 'sev4';
export type IncidentState =
  | 'open'
  | 'investigating'
  | 'mitigated'
  | 'resolved'
  | 'closed';

export type PolicyState =
  | 'draft'
  | 'in_review'
  | 'approved'
  | 'published'
  | 'retired';

export type TaskState =
  | 'todo'
  | 'in_progress'
  | 'blocked'
  | 'in_review'
  | 'done';

export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface ActivityEvent {
  id: ID;
  timestamp: ISO;
  actorId: ID;
  message: string;
  action: string;
  entityType: string;
  entityId: ID;
  metadata?: Record<string, string | number | boolean>;
}

export interface BaseEntity {
  id: ID;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
}

export interface Person extends BaseEntity {
  name: string;
  role: string;
  department: string;
  isCurrentUser?: boolean;
  email: string;
}

export interface FrameworkSection {
  key: string;
  title: string;
}

export interface FrameworkControlCount {
  frameworkId: FrameworkKey;
  requirementId: string;
}

export interface Framework {
  id: FrameworkKey;
  name: string;
  version: string;
  ownerId: ID;
  controlsTotal: number;
  implemented: number;
  inProgress: number;
  needsReview: number;
  failing: number;
  notStarted: number;
  lastAssessment: ISO;
  nextAuditDate: ISO;
  sections: FrameworkSection[];
}

export interface Control extends BaseEntity {
  id: string;
  framework_requirements: FrameworkControlCount[];
  name: string;
  status: ControlStatus;
  ownerId: ID;
  evidenceCount: number;
  lastReviewed: ISO | null;
  nextReview: ISO | null;
  description: string;
  implementationGuidance: string;
  testProcedure: string;
}

export interface Evidence extends BaseEntity {
  id: ID;
  type: 'screenshot' | 'configuration' | 'policy_doc' | 'log_sample' | 'attestation' | 'report' | 'ticket';
  name: string;
  status: EvidenceStatus;
  controlIds: ID[];
  lastCollected: ISO | null;
  nextDue: ISO | null;
  ownerId: ID;
  source: string;
}

export interface Risk extends BaseEntity {
  id: ID;
  title: string;
  ownerId: ID;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  inherentScore: number;
  residualScore: number;
  treatmentType: 'Mitigate' | 'Accept' | 'Transfer' | 'Avoid';
  treatmentPlan?: string;
  linkedControls: ID[];
  status: RiskStatus;
  framework: FrameworkKey;
  nextReview: ISO | null;
}

export interface Vendor extends BaseEntity {
  id: ID;
  name: string;
  category: string;
  tier: VendorTier;
  monthlySpend: number;
  contractStart: ISO;
  contractEnd: ISO;
  ownerId: ID;
  questionnaireCompletion: number;
}

export interface AuditFinding {
  id: ID;
  severity: 'critical' | 'high' | 'medium' | 'low';
  controlId: ID;
  response: string;
  remediationDue: ISO;
  status: 'open' | 'in_review' | 'resolved';
}

export interface AuditRequest {
  id: ID;
  controlId: ID;
  type: 'Requested' | 'Provided' | 'Accepted' | 'Rejected';
}

export interface Audit extends BaseEntity {
  id: ID;
  name: string;
  framework: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  internalOwnerId: ID;
  scopeWindow: { start: ISO; end: ISO };
  findings: AuditFinding[];
  evidenceRequests: AuditRequest[];
  milestones: { name: string; date: ISO; done: boolean }[];
  findingStats: {
    openFindings: number;
    evidenceCompletionPercent: number;
  };
}

export interface Incident extends BaseEntity {
  id: ID;
  title: string;
  description: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: ID;
  detectedAt: ISO;
  mitigatedAt: ISO | null;
  resolvedAt: ISO | null;
}

export interface PolicyVersion {
  id: ID;
  version: string;
  createdAt: ISO;
  content: string;
  createdBy: ID;
}

export interface Policy extends BaseEntity {
  id: ID;
  title: string;
  category: string;
  state: PolicyState;
  versions: PolicyVersion[];
  approvers: { personId: ID; approved: boolean }[];
}

export interface Training extends BaseEntity {
  id: ID;
  name: string;
  dueDate: ISO;
  completionRate: number;
  assignees: { personId: ID; completed: boolean; completedAt: ISO | null }[];
}

export interface TaskItem extends BaseEntity {
  id: ID;
  title: string;
  priority: Priority;
  state: TaskState;
  ownerId: ID;
  dueDate: ISO;
  entityType:
    | 'control'
    | 'risk'
    | 'vendor'
    | 'audit'
    | 'incident'
    | 'evidence'
    | 'policy'
    | 'training';
  linkedEntityId: ID;
}

export interface Notification {
  id: ID;
  createdAt: ISO;
  message: string;
  entityType: string;
  entityId: ID;
  read: boolean;
}

export type Statusish =
  | ControlStatus
  | EvidenceStatus
  | RiskStatus
  | VendorTier
  | AuditState
  | IncidentSeverity
  | IncidentState
  | PolicyState
  | TaskState;

export function ensureStatusHandled(_status: never): never {
  throw new Error('Unreachable status handler branch');
}
