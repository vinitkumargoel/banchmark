// file: src/types/tasks.ts
import type { BaseEntity, EntityType, ID, ISO, Priority } from "./core";
import type { TaskState } from "./enums";

export interface Task extends BaseEntity {
  code: string;
  title: string;
  state: TaskState;
  priority: Priority;
  assigneeId: ID;
  dueDate: ISO;
  /** The entity this task hangs off (control, risk, vendor, audit, evidence). */
  entityType: EntityType;
  entityId: ID;
  entityLabel: string;
}
