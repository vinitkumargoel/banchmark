import type { ID, ISO } from "./enums";
import type { ActivityEvent } from "./activity";

export interface TrainingCompletion {
  personId: ID;
  completedAt: ISO | null;
  score: number | null;
}

export interface Training {
  id: ID;
  name: string;
  description: string;
  category: string;
  assignedPeople: ID[];
  completions: TrainingCompletion[];
  dueDate: ISO;
  createdAt: ISO;
  updatedAt: ISO;
  activity: ActivityEvent[];
}
