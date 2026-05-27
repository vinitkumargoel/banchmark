import type { ID, ISO, FrameworkKey, RiskStatus } from "./enums";
import type { ActivityEvent } from "./activity";

export interface RiskMitigatingAction {
  id: ID;
  description: string;
  assigneeId: ID;
  dueDate: ISO;
  status: "todo" | "in_progress" | "done";
}

export interface Risk {
  id: ID;
  title: string;
  description: string;
  status: RiskStatus;
  ownerId: ID;
  likelihood: number;
  impact: number;
  inherentScore: number;
  residualScore: number;
  treatment: "mitigate" | "accept" | "transfer" | "avoid" | null;
  treatmentPlan: string;
  mitigatingActions: RiskMitigatingAction[];
  linkedControlIds: ID[];
  frameworkKeys: FrameworkKey[];
  nextReview: ISO;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
}
