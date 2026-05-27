import type { ID, ISO, EvidenceStatus } from "./enums";
import type { ActivityEvent } from "./activity";

export interface Evidence {
  id: ID;
  name: string;
  type: "screenshot" | "configuration" | "policy_doc" | "log_sample" | "attestation" | "report" | "ticket";
  controlIds: ID[];
  status: EvidenceStatus;
  lastCollected: ISO;
  nextDue: ISO;
  ownerId: ID;
  source: string;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
}
