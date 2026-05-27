import type { Control, Risk, RiskStatus } from "../types/domain";
import { baseEntity, id, iso, pick } from "./helpers";

const titles = [
  "Inadequate logging on customer-data services",
  "Third-party SaaS without DPA in place",
  "Delayed access-revocation on offboarded employees",
  "Cloud storage bucket policy drift",
  "Unreviewed privileged database access",
  "Disaster recovery test misses recovery objective",
  "Security training completion below policy",
  "Vendor outage affecting customer notifications",
] as const;
const statuses: RiskStatus[] = ["identified", "assessed", "mitigating", "accepted", "closed"];
const owners = ["PER-001", "PER-002", "PER-005", "PER-008", "PER-009", "PER-012"];

export function makeRisks(controls: Control[]): Risk[] {
  return Array.from({ length: 35 }, (_, index) => {
    const likelihood = (index % 5) + 1;
    const impact = ((index * 2) % 5) + 1;
    const linked = [pick(controls, index * 3), pick(controls, index * 5 + 1)];
    return {
      ...baseEntity(id("RSK", 300 + index, 4), pick(owners, index), -120 + index),
      entityType: "risk",
      status: pick(statuses, index),
      title: `${pick(titles, index)} ${index > 7 ? `(${index + 1})` : ""}`.trim(),
      ownerId: pick(owners, index),
      frameworkKey: pick(linked, 0).frameworkMappings[0]?.frameworkKey ?? "soc2",
      likelihood,
      impact,
      residualScore: Math.max(1, likelihood * impact - (index % 6)),
      treatment: pick(["mitigate", "accept", "transfer", "avoid"] as const, index),
      treatmentPlan: "Track owner actions weekly, verify control coverage, and document residual acceptance.",
      linkedControlIds: linked.map((control) => control.id),
      actions: [
        { id: id("ACTN", index * 2, 4), title: "Refresh evidence sample", assigneeId: pick(owners, index + 1), dueDate: iso(10 + index), done: index % 3 === 0 },
        { id: id("ACTN", index * 2 + 1, 4), title: "Review treatment acceptance", assigneeId: pick(owners, index + 2), dueDate: iso(20 + index), done: false },
      ],
      nextReview: iso(18 + index * 2),
      comments: [],
    };
  });
}
