import type { ID, ISO, PolicyState } from "./enums";
import type { ActivityEvent } from "./activity";

export interface PolicyVersion {
  id: ID;
  version: string;
  content: string;
  publishedAt: ISO;
  publishedBy: ID;
  notes: string;
}

export interface PolicyApproval {
  personId: ID;
  status: "pending" | "approved" | "rejected";
  date: ISO | null;
  comment: string;
}

export interface Policy {
  id: ID;
  name: string;
  category: string;
  state: PolicyState;
  ownerId: ID;
  versions: PolicyVersion[];
  approvals: PolicyApproval[];
  createdAt: ISO;
  updatedAt: ISO;
  activity: ActivityEvent[];
}
