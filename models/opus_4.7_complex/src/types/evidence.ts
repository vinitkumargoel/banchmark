// file: src/types/evidence.ts
import type { BaseEntity, ID, ISO } from "./core";
import type { EvidenceStatus, EvidenceType } from "./enums";

export interface Evidence extends BaseEntity {
  /** Monospace display id, e.g. EVD-1042. */
  code: string;
  name: string;
  type: EvidenceType;
  status: EvidenceStatus;
  controlIds: ID[];
  ownerId: ID;
  /** Originating system, e.g. "AWS Config", "Okta", "Manual upload". */
  source: string;
  lastCollected: ISO | null;
  nextDue: ISO | null;
}
