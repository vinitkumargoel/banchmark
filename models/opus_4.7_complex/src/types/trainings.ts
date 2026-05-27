// file: src/types/trainings.ts
import type { BaseEntity, ID, ISO } from "./core";
import type { TrainingStatus } from "./enums";

export interface TrainingAssignment {
  personId: ID;
  status: TrainingStatus;
  completedAt: ISO | null;
}

export interface Training extends BaseEntity {
  code: string;
  name: string;
  description: string;
  category: string;
  ownerId: ID;
  dueDate: ISO;
  assignments: TrainingAssignment[];
}
