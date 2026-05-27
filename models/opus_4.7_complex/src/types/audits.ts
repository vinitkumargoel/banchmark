// file: src/types/audits.ts
import type { BaseEntity, ID, ISO } from "./core";
import type {
  AuditState,
  EvidenceRequestStatus,
  FindingSeverity,
  FindingStatus,
  FrameworkKey,
} from "./enums";

export interface Finding {
  id: ID;
  code: string;
  title: string;
  severity: FindingSeverity;
  controlId: ID;
  response: string;
  remediationDue: ISO;
  status: FindingStatus;
}

export interface EvidenceRequest {
  id: ID;
  name: string;
  status: EvidenceRequestStatus;
  controlId: ID;
  requestedAt: ISO;
}

export interface AuditMilestone {
  id: ID;
  name: string;
  date: ISO;
  ownerId: ID;
  done: boolean;
}

export interface AuditStateStamp {
  state: AuditState;
  at: ISO;
}

export interface Audit extends BaseEntity {
  code: string;
  name: string;
  framework: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  firmName: string;
  ownerId: ID;
  scopeStart: ISO;
  scopeEnd: ISO;
  findings: Finding[];
  evidenceRequests: EvidenceRequest[];
  milestones: AuditMilestone[];
  stateHistory: AuditStateStamp[];
}
