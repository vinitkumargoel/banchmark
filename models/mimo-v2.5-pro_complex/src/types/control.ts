import type { ID, ISO, FrameworkKey, ControlStatus } from "./enums";
import type { ActivityEvent } from "./activity";

export interface Control {
  id: ID;
  name: string;
  description: string;
  status: ControlStatus;
  ownerId: ID;
  implementationGuidance: string;
  testProcedure: string;
  frameworkRequirements: { frameworkKey: FrameworkKey; sectionId: string; requirementId: string }[];
  evidenceIds: ID[];
  reviewCadence: string;
  lastReviewed: ISO;
  nextReview: ISO;
  createdAt: ISO;
  updatedAt: ISO;
  createdBy: ID;
  activity: ActivityEvent[];
}
