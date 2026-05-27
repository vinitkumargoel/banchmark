import type { Control, FrameworkKey } from "@/types";
import { dateForIndex, frameworkMeta, makeId, controlPhrases, repeatValue } from "./shared";
import { people } from "./people";

const statusPlan = [
  ...repeatValue("implemented", 91),
  ...repeatValue("in_progress", 33),
  ...repeatValue("needs_review", 17),
  ...repeatValue("failing", 13),
  ...repeatValue("not_started", 17),
] as const satisfies readonly Control["status"][];

const frameworkOrder: FrameworkKey[] = ["soc2", "iso27001", "hipaa", "gdpr", "pci_dss"];

export interface ControlsBuildResult {
  controls: Record<string, Control>;
  controlsByFramework: Record<FrameworkKey, string[]>;
  sectionControlIds: Record<FrameworkKey, Record<string, string[]>>;
}

export function buildControls(): ControlsBuildResult {
  const controls: Record<string, Control> = {};
  const controlsByFramework: Record<FrameworkKey, string[]> = {
    soc2: [],
    iso27001: [],
    hipaa: [],
    gdpr: [],
    pci_dss: [],
  };
  const sectionControlIds: Record<FrameworkKey, Record<string, string[]>> = {
    soc2: {},
    iso27001: {},
    hipaa: {},
    gdpr: {},
    pci_dss: {},
  };
  let index = 0;

  for (const frameworkKey of frameworkOrder) {
    const meta = frameworkMeta[frameworkKey];
    const ownerId = makeId("PER", meta.ownerIndex);
    meta.sectionTitles.forEach((sectionTitle, sectionIndex) => {
      const sectionId = `${frameworkKey}-section-${String(sectionIndex + 1).padStart(2, "0")}`;
      sectionControlIds[frameworkKey][sectionId] = [];
      const controlsInSection = Math.max(1, Math.floor(meta.controlCount / meta.sectionTitles.length) + (sectionIndex < meta.controlCount % meta.sectionTitles.length ? 1 : 0));
      for (let sectionOffset = 0; sectionOffset < controlsInSection; sectionOffset += 1) {
        const id = makeId("CTL", index);
        const status = statusPlan[index] ?? "implemented";
        const owner = people[makeId("PER", (index + sectionOffset + sectionIndex) % Object.keys(people).length)]!;
        const createdAt = dateForIndex(index % 90);
        const requirementIndex = sectionOffset + 1;
        const control: Control = {
          id,
          createdAt,
          updatedAt: createdAt,
          createdBy: ownerId,
          activity: [],
          name: `${sectionTitle.replace(/^[^.]+\s/, "")} control ${requirementIndex}`,
          description: `HelixGRC maintains a documented control for ${sectionTitle.toLowerCase()} with reviewer traceability and evidence capture.`,
          guidance: controlPhrases[index % controlPhrases.length]!,
          testProcedure: `Sample a recent change, review the associated evidence, and confirm the control operated during the last quarter.`,
          status,
          ownerId: owner.id,
          reviewCadence: sectionIndex % 2 === 0 ? "Quarterly" : "Monthly",
          lastReviewedAt: dateForIndex(10 + index),
          nextReviewAt: dateForIndex(40 + index),
          frameworkRequirements: [
            {
              frameworkKey,
              requirementId: `${frameworkKey.toUpperCase()}-${String(sectionIndex + 1).padStart(2, "0")}.${String(requirementIndex).padStart(2, "0")}`,
              sectionId,
            },
          ],
          evidence: [],
          comments: [],
        };
        controls[id] = control;
        controlsByFramework[frameworkKey].push(id);
        sectionControlIds[frameworkKey][sectionId].push(id);
        index += 1;
      }
    });
  }

  return { controls, controlsByFramework, sectionControlIds };
}

export const controlsBuild = buildControls();
