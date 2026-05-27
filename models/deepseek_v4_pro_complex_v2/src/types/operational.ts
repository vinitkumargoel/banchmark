// file: src/types/operational.ts
import type { ID, ISO, PolicyState, TaskPriority, TaskState, EntityType } from "./enums";
import type { ActivityEvent } from "./entities";

// ===== Policies =====

export interface PolicyVersion {
  version: number;
  date: ISO;
  authorId: ID;
  content: string;
  notes: string;
}

export interface PolicyApproval {
  personId: ID;
  status: "pending" | "approved" | "rejected";
  date: ISO | null;
}

export interface Policy {
  id: ID;
  name: string;
  category: string;
  status: PolicyState;
  ownerId: ID;
  versions: PolicyVersion[];
  approvers: PolicyApproval[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

// ===== Trainings =====

export interface TrainingAssignment {
  personId: ID;
  completed: boolean;
  completedAt: ISO | null;
  score: number | null;
}

export interface Training {
  id: ID;
  name: string;
  description: string;
  category: string;
  dueDays: number;
  assignments: TrainingAssignment[];
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

// ===== Tasks =====

export interface Task {
  id: ID;
  title: string;
  description: string;
  status: TaskState;
  priority: TaskPriority;
  assigneeId: ID;
  entityType: EntityType;
  entityId: ID;
  dueDate: ISO;
  activity: ActivityEvent[];
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
}

// ===== Helpers =====

export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(value)}`);
}
