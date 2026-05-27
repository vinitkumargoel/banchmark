import type { Risk } from "../types";
import { controls } from "./controls";
import { makeDate, pickMany, pickFrom } from "./seed";

const titles = [
  "Inadequate logging on customer-data services",
  "Third-party SaaS without DPA in place",
  "Delayed access-revocation on offboarded employees",
  "Untracked production break-glass access",
  "Security patching backlog across edge services",
  "Insufficient audit logging retention",
  "Inconsistent MFA enforcement for contractors",
  "Manual evidence collection for key controls"
];

const frameworks = ["soc2", "iso27001", "hipaa", "gdpr", "pci_dss"] as const;
const treatments: Risk["treatment"][] = ["mitigate", "accept", "transfer", "avoid"];
const statuses: Risk["status"][] = ["identified", "assessed", "mitigating", "accepted", "closed"];

export const risks: Risk[] = Array.from({ length: 35 }, (_, index) => {
  const code = `RSK-${(3100 + index).toString().padStart(4, "0")}`;
  const likelihood = ((index % 5) + 1) as 1 | 2 | 3 | 4 | 5;
  const impact = ((((index + 2) % 5) + 1)) as 1 | 2 | 3 | 4 | 5;
  const inherentScore = likelihood * impact;
  const residualScore = Math.max(1, inherentScore - (index % 3));
  return {
    id: code,
    code,
    title: `${pickFrom(titles, `risk-${index}`)}`,
    description: "Documented risk in the register with explicit owner and treatment path.",
    ownerId: `PER-0${((index % 8) + 1).toString().padStart(2, "0")}`,
    linkedControlIds: pickMany(controls, `risk-controls-${index}`, (index % 3) + 1).map((control) => control.id),
    framework: frameworks[index % frameworks.length] ?? "soc2",
    likelihood,
    impact,
    inherentScore,
    residualScore,
    treatment: treatments[index % treatments.length] as Risk["treatment"],
    treatmentPlan: "Track compensating controls and assign remediation actions to engineering owner.",
    mitigatingActions: Array.from({ length: 2 }, (_, actionIdx) => ({
      id: `${code}-ACT-${actionIdx + 1}`,
      title: `Mitigation action ${actionIdx + 1}`,
      assigneeId: `PER-0${((index + actionIdx) % 10 + 1).toString().padStart(2, "0")}`,
      dueAt: makeDate(15 + index + actionIdx * 6),
      done: actionIdx === 0 && index % 3 === 0
    })),
    status: statuses[index % statuses.length] as Risk["status"],
    nextReviewAt: makeDate(20 + index * 2),
    comments: [],
    createdAt: makeDate(-170 + index),
    updatedAt: makeDate(-12 + (index % 9)),
    createdBy: "PER-001",
    activity: []
  };
});
