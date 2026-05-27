import type { Control, ControlStatus, FrameworkKey } from "../types";
import { frameworks } from "./frameworks";
import { makeDate, pickFrom } from "./seed";

const statuses: ControlStatus[] = [
  ...Array<ControlStatus>(72).fill("implemented"),
  ...Array<ControlStatus>(26).fill("in_progress"),
  ...Array<ControlStatus>(13).fill("needs_review"),
  ...Array<ControlStatus>(10).fill("failing"),
  ...Array<ControlStatus>(9).fill("not_started")
];

const controlTemplates = [
  "Access review cadence",
  "Privilege boundary controls",
  "Incident communication procedure",
  "Change management evidence trail",
  "Production logging standards",
  "Secrets rotation schedule",
  "Backup restore validation",
  "Endpoint protection enforcement",
  "Third-party risk workflow",
  "Security awareness attestation"
];

function requirementFor(framework: FrameworkKey, index: number): string {
  const frameworkDef = frameworks.find((item) => item.key === framework);
  const section = frameworkDef?.sections[index % (frameworkDef.sections.length || 1)];
  const code = section?.requirementCodes[index % (section.requirementCodes.length || 1)];
  return code ?? `${framework.toUpperCase()}-${index + 1}`;
}

function controlFrameworks(index: number): FrameworkKey[] {
  if (index < 60) {
    return ["soc2", index % 2 === 0 ? "iso27001" : "hipaa"];
  }
  if (index < 110) {
    return ["iso27001", index % 3 === 0 ? "gdpr" : "pci_dss"];
  }
  if (index < 120) {
    return ["hipaa", "gdpr"];
  }
  return ["pci_dss", "soc2"];
}

export const controls: Control[] = Array.from({ length: 130 }, (_, index) => {
  const frameworksForControl = controlFrameworks(index);
  const code = `CTL-${(4219 + index).toString().padStart(5, "0")}`;
  const titleSeed = pickFrom(controlTemplates, `title-${index}`);
  return {
    id: code,
    code,
    name: `${titleSeed} ${index + 1}`,
    description: "Documented control with owner accountability, implementation notes, and verification evidence.",
    implementationGuidance: "Implement via owner-owned runbooks, quarterly review, and monitored execution.",
    testProcedure: "Sample the last two executions and confirm evidence freshness and owner sign-off.",
    status: statuses[index] as ControlStatus,
    ownerId: `PER-0${((index % 9) + 1).toString().padStart(2, "0")}`,
    reviewCadenceDays: 90,
    lastReviewedAt: makeDate(-80 + (index % 40)),
    nextReviewAt: makeDate(10 + (index % 85)),
    frameworkRequirements: frameworksForControl.map((framework, mapIndex) => ({
      framework,
      requirement: requirementFor(framework, index + mapIndex)
    })),
    evidenceIds: [],
    comments: [],
    createdAt: makeDate(-200 + (index % 120)),
    updatedAt: makeDate(-8 + (index % 15)),
    createdBy: "PER-001",
    activity: []
  };
});
