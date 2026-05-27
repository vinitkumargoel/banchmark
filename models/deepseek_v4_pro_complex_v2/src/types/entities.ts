// file: src/types/entities.ts
import type {
  ID, ISO, FrameworkKey, ControlStatus, EvidenceStatus, EvidenceType,
  RiskStatus, RiskTreatment, VendorTier, VendorCategory, EntityType,
} from "./enums";

// ===== Activity & System =====

export interface ActivityEvent {
  id: ID;
  entityType: EntityType | "system";
  entityId: ID;
  actorId: ID;
  actorName: string;
  action: string;
  description: string;
  timestamp: ISO;
  metadata?: Record<string, string>;
}

export interface Comment {
  id: ID;
  authorId: ID;
  body: string;
  timestamp: ISO;
  parentId: ID | null;
  mentions: ID[];
}

export interface SavedView {
  id: ID;
  name: string;
  page: string;
  filters: Record<string, string>;
  sort?: { field: string; direction: "asc" | "desc" };
}

export interface Notification {
  id: ID;
  title: string;
  description: string;
  timestamp: ISO;
  read: boolean;
  entityType?: EntityType;
  entityId?: ID;
}

// ===== People =====

export interface Person {
  id: ID;
  name: string;
  email: string;
  role: string;
  department: string;
  isCurrentUser: boolean;
  avatarColor: string;
}

// ===== Frameworks =====

export interface FrameworkSection {
  id: ID;
  name: string;
  description: string;
  controls: ID[];
}

export interface Framework {
  id: ID;
  key: FrameworkKey;
  name: string;
  version: string;
  description: string;
  sections: FrameworkSection[];
  ownerId: ID;
  lastAssessmentDate: ISO;
  nextAuditDate: ISO;
}

// ===== Controls =====

export interface FrameworkRequirement {
  frameworkKey: FrameworkKey;
  requirementId: string;
  description: string;
}

export interface Control {
  id: ID;
  name: string;
  description: string;
  implementationGuidance: string;
  testProcedure: string;
  status: ControlStatus;
  ownerId: ID;
  reviewCadenceDays: number;
  lastReviewed: ISO;
  nextReview: ISO;
  frameworkRequirements: FrameworkRequirement[];
  activity: ActivityEvent[];
  comments: Comment[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

// ===== Evidence =====

export interface Evidence {
  id: ID;
  name: string;
  type: EvidenceType;
  status: EvidenceStatus;
  controlIds: ID[];
  collectedAt: ISO;
  nextDue: ISO;
  ownerId: ID;
  source: string;
  description: string;
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

// ===== Risks =====

export interface RiskAction {
  id: ID;
  description: string;
  assigneeId: ID;
  dueDate: ISO;
  completed: boolean;
}

export interface RiskTreatmentPlan {
  type: RiskTreatment;
  justification: string;
  actions: RiskAction[];
}

export interface Risk {
  id: ID;
  title: string;
  description: string;
  status: RiskStatus;
  ownerId: ID;
  likelihood: number;
  impact: number;
  inherentScore: number;
  residualScore: number;
  treatment: RiskTreatmentPlan;
  linkedControlIds: ID[];
  frameworkKey: FrameworkKey | null;
  nextReview: ISO;
  activity: ActivityEvent[];
  comments: Comment[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

// ===== Vendors =====

export interface Contract {
  id: ID;
  name: string;
  startDate: ISO;
  endDate: ISO;
  renewalStatus: "active" | "renewing" | "expiring" | "expired";
}

export interface Vendor {
  id: ID;
  name: string;
  category: VendorCategory;
  tier: VendorTier;
  monthlySpend: number;
  ownerId: ID;
  contracts: Contract[];
  questionnaireCompletion: number;
  contactInfo: { email: string; phone?: string };
  servicesProvided: string;
  dataProcessed: string;
  dataResidency: string;
  linkedRiskIds: ID[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}




