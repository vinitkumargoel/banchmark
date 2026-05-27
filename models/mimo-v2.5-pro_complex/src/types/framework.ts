import type { ID, ISO, FrameworkKey } from "./enums";
import type { ActivityEvent } from "./activity";

export interface FrameworkSection {
  id: string;
  name: string;
  description: string;
  controlIds: ID[];
}

export interface Framework {
  id: ID;
  key: FrameworkKey;
  name: string;
  version: string;
  sections: FrameworkSection[];
  owner: ID;
  lastAssessmentDate: ISO;
  nextAuditDate: ISO;
  createdAt: ISO;
  updatedAt: ISO;
  activity: ActivityEvent[];
}
