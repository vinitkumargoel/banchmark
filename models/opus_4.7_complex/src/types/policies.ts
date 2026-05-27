// file: src/types/policies.ts
import type { BaseEntity, ID, ISO } from "./core";
import type { ApprovalStatus, PolicyState } from "./enums";

export interface PolicyVersion {
  id: ID;
  version: string;
  createdAt: ISO;
  authorId: ID;
  notes: string;
  /** Full policy body text — diffed line-by-line between versions. */
  content: string;
}

export interface PolicyApprover {
  personId: ID;
  status: ApprovalStatus;
  at: ISO | null;
}

export interface Policy extends BaseEntity {
  code: string;
  name: string;
  category: string;
  state: PolicyState;
  ownerId: ID;
  versions: PolicyVersion[];
  approvers: PolicyApprover[];
  nextReview: ISO;
}
