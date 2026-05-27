import type { Control, ControlMapping, ControlStatus, FrameworkKey } from "../types/domain";
import { controlNouns, baseEntity, id, iso, pick } from "./helpers";
import { getSection, requirementId } from "./frameworks";

const statuses: ControlStatus[] = [
  ...Array<ControlStatus>(66).fill("implemented"),
  ...Array<ControlStatus>(24).fill("in_progress"),
  ...Array<ControlStatus>(12).fill("needs_review"),
  ...Array<ControlStatus>(10).fill("failing"),
  ...Array<ControlStatus>(8).fill("not_started"),
];

const owners = ["PER-001", "PER-002", "PER-003", "PER-004", "PER-006", "PER-007", "PER-009", "PER-012"];
const frameworks: FrameworkKey[] = ["soc2", "iso27001", "hipaa", "gdpr", "pci_dss"];

function primaryFramework(index: number): FrameworkKey {
  if (index < 60) return "soc2";
  if (index < 110) return "iso27001";
  return pick(frameworks, index);
}

function mappings(index: number): ControlMapping[] {
  const keys = [primaryFramework(index)];
  if (index % 3 === 0) keys.push(pick(frameworks, index + 1));
  if (index % 11 === 0) keys.push(pick(frameworks, index + 2));
  return [...new Set(keys)].map((frameworkKey, offset) => {
    const section = getSection(frameworkKey, index + offset);
    return { frameworkKey, sectionId: section.id, requirementId: requirementId(frameworkKey, index + offset) };
  });
}

export const controlsSeed: Control[] = Array.from({ length: 128 }, (_, index) => {
  const controlId = id("CTL", 4219 + index, 5);
  const noun = pick(controlNouns, index);
  const ownerId = pick(owners, index);
  return {
    ...baseEntity(controlId, ownerId, -180 + index),
    entityType: "control",
    status: pick(statuses, index),
    name: `${noun} operating control`,
    description: `Defines the required evidence, operating owner, and review evidence for ${noun.toLowerCase()}.`,
    ownerId,
    frameworkMappings: mappings(index),
    evidenceIds: [],
    guidance: `Operate ${noun.toLowerCase()} with documented ownership, approval records, and periodic evidence refresh.`,
    testProcedure: `Sample recent changes, verify approval, inspect evidence freshness, and confirm exceptions are tracked.`,
    cadence: pick(["Monthly", "Quarterly", "Semiannual", "Annual"], index),
    lastReviewed: iso(-45 + (index % 35)),
    nextReview: iso(10 + (index % 80)),
    comments: [],
  };
});
