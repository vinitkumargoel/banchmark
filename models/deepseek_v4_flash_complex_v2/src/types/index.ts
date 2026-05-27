/* file: src/types/index.ts */

export type ID = string;
export type ISO = string;
export type FrameworkKey = 'soc2' | 'iso27001' | 'hipaa' | 'gdpr' | 'pci_dss';

export type ControlStatus = 'not_started' | 'in_progress' | 'implemented' | 'needs_review' | 'failing';
export type EvidenceStatus = 'current' | 'expiring_soon' | 'expired' | 'missing';
export type RiskStatus = 'identified' | 'assessed' | 'mitigating' | 'accepted' | 'closed';
export type VendorTier = 'critical' | 'high' | 'medium' | 'low';
export type AuditState = 'scoping' | 'fieldwork' | 'remediation' | 'issued' | 'closed';
export type IncidentSeverity = 'sev1' | 'sev2' | 'sev3' | 'sev4';
export type IncidentState = 'open' | 'investigating' | 'mitigated' | 'resolved' | 'closed';
export type PolicyState = 'draft' | 'in_review' | 'approved' | 'published' | 'retired';
export type TaskState = 'todo' | 'in_progress' | 'blocked' | 'in_review' | 'done';
export type EvidenceType = 'screenshot' | 'configuration_export' | 'policy_doc' | 'log_sample' | 'attestation' | 'report' | 'ticket';
export type RiskTreatment = 'mitigate' | 'accept' | 'transfer' | 'avoid';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';
export type RiskScore = 1 | 2 | 3 | 4 | 5;

export type ActivityAction =
  | 'created' | 'updated' | 'status_changed' | 'comment_added'
  | 'evidence_added' | 'evidence_removed' | 'owner_changed' | 'reviewed'
  | 'approved' | 'rejected' | 'archived' | 'reassigned';

export interface ActivityEvent {
  id: ID; action: ActivityAction; actorId: ID; entityId: ID;
  entityType: string; description: string; timestamp: ISO;
  metadata?: Record<string, string>;
}

export interface Person {
  id: ID; name: string; email: string; role: string; department: string;
  avatarUrl?: string; isCurrentUser: boolean;
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface FrameworkCategory { id: ID; name: string; description: string; }

export interface Framework {
  id: ID; key: FrameworkKey; name: string; version: string; description: string;
  categories: FrameworkCategory[]; totalControls: number; implemented: number;
  inProgress: number; needsReview: number; failing: number; notStarted: number;
  lastAssessmentDate?: ISO; nextAuditDate?: ISO; ownerId: ID;
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface Control {
  id: ID; name: string; description: string; implementationGuidance: string;
  testProcedure: string; status: ControlStatus; ownerId: ID;
  frameworkRequirements: { frameworkKey: FrameworkKey; requirementId: string; requirementName: string }[];
  evidenceCount: number; lastReviewed?: ISO; nextReview?: ISO; reviewCadence: number;
  categoryId: ID; frameworkKey: FrameworkKey;
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface Evidence {
  id: ID; name: string; type: EvidenceType; status: EvidenceStatus; source: string;
  controlIds: ID[]; ownerId: ID; lastCollected: ISO; nextDue: ISO;
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface Risk {
  id: ID; title: string; description: string; ownerId: ID;
  likelihood: RiskScore; impact: RiskScore; inherentScore: number; residualScore: number;
  treatment: RiskTreatment; status: RiskStatus; treatmentPlan?: string;
  mitigatingActions: { id: ID; description: string; assigneeId: ID; dueDate: ISO; completed: boolean }[];
  linkedControlIds: ID[]; frameworkKey?: FrameworkKey; nextReview?: ISO;
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface Vendor {
  id: ID; name: string; category: string; tier: VendorTier; monthlySpend: number;
  contractStart: ISO; contractEnd: ISO; questionnaireCompletion: number; ownerId: ID;
  contactInfo?: string; services?: string; dataProcessed?: string; dataResidency?: string;
  riskIds: ID[]; createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface AuditFinding {
  id: ID; severity: IncidentSeverity; controlId: ID; description: string;
  response: string; remediationDueDate: ISO; status: 'open' | 'addressed' | 'closed';
}

export interface Audit {
  id: ID; name: string; frameworkKey: FrameworkKey; state: AuditState;
  leadAuditor: string; ownerId: ID; scopeWindowStart: ISO; scopeWindowEnd: ISO;
  findings: AuditFinding[]; evidenceRequestProgress: number; nextMilestone?: string;
  stateTimestamps: Partial<Record<AuditState, ISO>>;
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface IncidentTimelineEntry {
  id: ID; timestamp: ISO; description: string; actorId: ID;
}

export interface Incident {
  id: ID; title: string; severity: IncidentSeverity; state: IncidentState; ownerId: ID;
  detectedAt: ISO; mitigatedAt?: ISO; resolvedAt?: ISO; closedAt?: ISO;
  timeToMitigate?: number; timeToResolve?: number; description: string;
  timeline: IncidentTimelineEntry[]; affectedControlIds: ID[]; postMortem?: string;
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface PolicyVersion {
  id: ID; versionNumber: string; content: string;
  publishedAt?: ISO; publishedBy?: ID; changeNotes: string;
}

export interface PolicyApprover {
  personId: ID; status: 'pending' | 'approved' | 'rejected'; commentedAt?: ISO;
}

export interface Policy {
  id: ID; title: string; category: string; state: PolicyState; ownerId: ID;
  versions: PolicyVersion[]; currentVersionId: ID; approvers: PolicyApprover[];
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface TrainingAssignment {
  personId: ID; completed: boolean; completedAt?: ISO; score?: number;
}

export interface Training {
  id: ID; title: string; description: string; assignments: TrainingAssignment[];
  completionRate: number; createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface Task {
  id: ID; title: string; description: string; state: TaskState; priority: TaskPriority;
  assigneeId: ID; entityType: string; entityId: ID; dueDate?: ISO;
  createdAt: ISO; updatedAt: ISO; activity: ActivityEvent[];
}

export interface Comment {
  id: ID; entityId: ID; entityType: string; authorId: ID; body: string;
  mentions: ID[]; parentId?: ID; createdAt: ISO;
}

export function exhaustiveSwitch(value: never, message?: string): never {
  throw new Error(message ?? `Unhandled case: ${String(value)}`);
}