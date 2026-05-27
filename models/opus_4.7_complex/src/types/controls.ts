// file: src/types/controls.ts
import type { BaseEntity, Comment, ID, ISO } from "./core";
import type { ControlStatus } from "./enums";
import type { FrameworkRequirementRef } from "./frameworks";

export interface Control extends BaseEntity {
  /** Monospace display id, e.g. CTL-04219. */
  code: string;
  name: string;
  description: string;
  implementationGuidance: string;
  testProcedure: string;
  status: ControlStatus;
  ownerId: ID;
  frameworkRequirements: FrameworkRequirementRef[];
  evidenceIds: ID[];
  lastReviewed: ISO | null;
  nextReview: ISO | null;
  reviewCadenceDays: number;
  comments: Comment[];
}
