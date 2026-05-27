import type { Risk, RiskStatus } from "@/types";
import { dateForIndex, makeId, seedRng, repeatValue } from "./shared";
import { controlsBuild } from "./controls";
import { people } from "./people";

const titles = [
  "Inadequate logging on customer-data services",
  "Third-party SaaS without DPA in place",
  "Delayed access-revocation on offboarded employees",
  "Incomplete evidence for quarterly access review",
  "Fragmented owner coverage for production controls",
  "Unreviewed vendor security exceptions",
  "Backups not restored in the last 90 days",
  "Stale incident runbooks for customer-facing services",
  "Manual approvals bypassed during urgent changes",
  "No consistent retention policy for chat exports",
];

const statuses = [
  ...repeatValue("identified", 8),
  ...repeatValue("assessed", 8),
  ...repeatValue("mitigating", 10),
  ...repeatValue("accepted", 5),
  ...repeatValue("closed", 4),
] as const satisfies readonly RiskStatus[];

const treatments = ["mitigate", "mitigate", "mitigate", "accept", "transfer", "avoid"] as const;

export function buildRisks(): Record<string, Risk> {
  const rng = seedRng("risks");
  const controlIds = Object.keys(controlsBuild.controls);
  const personIds = Object.keys(people);
  return Object.fromEntries(
    statuses.map((status, index) => {
      const id = makeId("RSK", index);
      const linkedControls = Array.from(
        { length: 1 + Math.floor(rng() * 3) },
        (_, offset) => controlIds[(index * 7 + offset * 13) % controlIds.length]!,
      );
      const likelihood = (((index + 1) % 5) + 1) as Risk["likelihood"];
      const impact = (((index + 2) % 5) + 1) as Risk["impact"];
      const treatment = treatments[index % treatments.length]!;
      const actions = Array.from({ length: treatment === "mitigate" ? 3 : 1 }, (_, actionIndex) => ({
        id: `${id}-act-${actionIndex + 1}`,
        title: actionIndex === 0 ? "Assign owner and validate scope" : `Follow-up action ${actionIndex + 1}`,
        assigneeId: personIds[(index + actionIndex) % personIds.length]!,
        dueAt: dateForIndex(30 + index + actionIndex * 7),
        done: status === "closed" || (status === "accepted" && actionIndex === 0),
      }));
      const createdAt = dateForIndex(index);
      const risk: Risk = {
        id,
        createdAt,
        updatedAt: createdAt,
        createdBy: personIds[index % personIds.length]!,
        activity: [],
        title: titles[index % titles.length]!,
        ownerId: personIds[(index + 1) % personIds.length]!,
        frameworkKey: ["soc2", "iso27001", "hipaa", "gdpr", "pci_dss"][index % 5]! as Risk["frameworkKey"],
        likelihood,
        impact,
        inherentScore: likelihood * impact,
        residualScore: Math.max(1, likelihood * impact - (status === "mitigating" ? 3 : status === "closed" ? 5 : 1)),
        treatment,
        status,
        nextReviewAt: dateForIndex(14 + index),
        linkedControls,
        actions,
        summary: "This risk stays current through owner review, evidence collection, and periodic treatment updates.",
      };
      return [id, risk];
    }),
  );
}

export const risks = buildRisks();
