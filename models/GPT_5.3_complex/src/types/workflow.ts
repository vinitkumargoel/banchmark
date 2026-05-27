import type { ID, ISO, PolicyState, TaskState } from "./enums";
import type { BaseEntity, EntityKind } from "./entities";

export interface PolicyVersion {
  id: ID;
  version: string;
  content: string;
  notes: string;
  createdAt: ISO;
}

export interface PolicyApprover {
  id: ID;
  personId: ID;
  status: "approved" | "pending" | "rejected";
}

export interface Policy extends BaseEntity {
  title: string;
  category: string;
  ownerId: ID;
  status: PolicyState;
  versions: PolicyVersion[];
  approvers: PolicyApprover[];
}

export interface TrainingAssignment {
  personId: ID;
  completed: boolean;
  completedAt?: ISO;
}

export interface Training extends BaseEntity {
  title: string;
  completionRate: number;
  assignments: TrainingAssignment[];
}

export interface Task extends BaseEntity {
  title: string;
  entityType: EntityKind;
  entityId: ID;
  assigneeId: ID;
  dueAt: ISO;
  priority: "p0" | "p1" | "p2" | "p3";
  state: TaskState;
}

export interface NotificationItem {
  id: ID;
  title: string;
  body: string;
  createdAt: ISO;
  read: boolean;
  severity: "info" | "success" | "warning" | "error";
}
