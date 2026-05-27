import type {
  ControlStatus,
  EvidenceStatus,
  FrameworkKey,
  ID,
  ISO,
  RiskStatus,
} from "@/types/core";
import type { BaseEntity, CommentThread } from "@/types/shared";

export interface Person extends BaseEntity {
  kind: "person";
  name: string;
  role: string;
  department: string;
  email: string;
  isCurrentUser?: boolean;
}

export interface FrameworkSection {
  key: string;
  title: string;
  requirementCodes: string[];
}

export interface Framework extends BaseEntity {
  kind: "framework";
  key: FrameworkKey;
  name: string;
  version: string;
  ownerId: ID;
  lastAssessment: ISO;
  nextAudit: ISO;
  sections: FrameworkSection[];
}

export interface FrameworkRequirement {
  framework: FrameworkKey;
  sectionKey: string;
  code: string;
}

export interface Control extends BaseEntity {
  kind: "control";
  title: string;
  description: string;
  implementationGuidance: string;
  testProcedure: string;
  ownerId: ID;
  status: ControlStatus;
  reviewCadence: string;
  lastReviewed: ISO;
  nextReview: ISO;
  frameworkRequirements: FrameworkRequirement[];
  evidenceIds: ID[];
  comments: CommentThread[];
}

export interface Evidence extends BaseEntity {
  kind: "evidence";
  name: string;
  type: "screenshot" | "configuration" | "policy" | "log" | "attestation" | "report" | "ticket";
  controlIds: ID[];
  status: EvidenceStatus;
  lastCollected: ISO;
  nextDue: ISO;
  ownerId: ID;
  source: string;
}

export interface RiskAction {
  id: ID;
  title: string;
  assigneeId: ID;
  dueDate: ISO;
  done: boolean;
}

export interface Risk extends BaseEntity {
  kind: "risk";
  title: string;
  ownerId: ID;
  status: RiskStatus;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  inherentScore: number;
  residualScore: number;
  treatment: "Mitigate" | "Accept" | "Transfer" | "Avoid";
  linkedControls: ID[];
  nextReview: ISO;
  summary: string;
  treatmentPlan: string;
  mitigatingActions: RiskAction[];
  comments: CommentThread[];
}
