import type { ID, ISO, TaskState, TaskPriority } from "./enums";
import type { ActivityEvent } from "./activity";

export interface Task {
  id: ID;
  title: string;
  description: string;
  state: TaskState;
  priority: TaskPriority;
  assigneeId: ID;
  entityId: ID;
  entityType: "control" | "risk" | "vendor" | "audit" | "evidence" | "incident";
  entityName: string;
  dueDate: ISO;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
}

export interface Comment {
  id: ID;
  authorId: ID;
  content: string;
  mentionIds: ID[];
  parentId: ID | null;
  createdAt: ISO;
  updatedAt: ISO;
}
