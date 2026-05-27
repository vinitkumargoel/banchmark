// file: src/types/risks.ts
import type { BaseEntity, Comment, ID, ISO } from "./core";
import type { RiskStatus, RiskTreatment } from "./enums";

export interface MitigatingAction {
  id: ID;
  title: string;
  assigneeId: ID;
  dueDate: ISO;
  done: boolean;
}

export interface Risk extends BaseEntity {
  /** Monospace display id, e.g. RSK-018. */
  code: string;
  title: string;
  description: string;
  ownerId: ID;
  category: string;
  /** 1–5 likelihood and impact; scores are likelihood × impact (1–25). */
  likelihood: number;
  impact: number;
  inherentScore: number;
  residualScore: number;
  treatment: RiskTreatment;
  treatmentPlan: string;
  status: RiskStatus;
  linkedControlIds: ID[];
  linkedVendorId?: ID;
  mitigatingActions: MitigatingAction[];
  nextReview: ISO;
  comments: Comment[];
  /** Conditional fields surfaced by treatment type in the wizard. */
  transferProvider?: string;
  acceptanceRationale?: string;
  avoidancePlan?: string;
}
