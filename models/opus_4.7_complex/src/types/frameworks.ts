// file: src/types/frameworks.ts
import type { ID, ISO } from "./core";
import type { FrameworkKey } from "./enums";

export interface FrameworkSection {
  /** Section id, e.g. "CC6" or "A.9". */
  id: string;
  code: string;
  name: string;
  /** Controls (by id) mapped into this section for this framework. */
  controlIds: ID[];
}

export interface Framework {
  key: FrameworkKey;
  name: string;
  shortName: string;
  version: string;
  versions: string[];
  description: string;
  ownerId: ID;
  lastAssessment: ISO;
  nextAudit: ISO;
  sections: FrameworkSection[];
}

export interface FrameworkRequirementRef {
  framework: FrameworkKey;
  /** Requirement id within the framework, e.g. "CC6.1" or "A.9.2.1". */
  requirementId: string;
  sectionId: string;
}
