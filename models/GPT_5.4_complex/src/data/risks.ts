import { createRng } from "@/lib/random";
import { buildActivity, buildBase, buildComment, makeId } from "@/data/shared";
import type { Control, Person, Risk } from "@/types/domain";

const titles = [
  "Inadequate logging on customer-data services",
  "Third-party SaaS without DPA in place",
  "Delayed access-revocation on offboarded employees",
  "Break-glass credentials without quarterly review",
  "Security alerts routed to a single engineer",
  "Missing production data retention validation",
  "Shared admin account still used for database restore",
];

export function buildRisks(controls: Control[], people: Person[]) {
  const rng = createRng("risks");
  const statuses: Risk["status"][] = ["identified", "assessed", "mitigating", "accepted", "closed"];
  const treatments: Risk["treatment"][] = ["Mitigate", "Accept", "Transfer", "Avoid"];
  return Array.from({ length: 35 }, (_, index) => {
    const likelihood = ((index % 5) + 1) as Risk["likelihood"];
    const impact = (((index + 2) % 5) + 1) as Risk["impact"];
    const owner = people[(index + 5) % people.length]!;
    return buildBase<Risk>(
      {
        id: `RSK-${String(index + 310).padStart(4, "0")}`,
        kind: "risk",
        title: `${titles[index % titles.length]} ${index + 1}`,
        ownerId: owner.id,
        status: statuses[index % statuses.length]!,
        likelihood,
        impact,
        inherentScore: likelihood * impact,
        residualScore: Math.max(1, likelihood * impact - (index % 7)),
        treatment: treatments[index % treatments.length]!,
        linkedControls: rng.pickMany(controls, rng.int(1, 4)).map((control) => control.id),
        nextReview: `2026-${String((index % 6) + 6).padStart(2, "0")}-${String((index % 20) + 2).padStart(2, "0")}T12:00:00Z`,
        summary: "This risk could weaken evidentiary confidence or increase response times during an external review.",
        treatmentPlan: "Reduce concentration risk, increase owner coverage, and verify closure criteria with evidence linked to the impacted controls.",
        mitigatingActions: Array.from({ length: 3 }, (_, actionIndex) => ({
          id: makeId("rak", index * 3 + actionIndex + 1),
          title: `Mitigating action ${actionIndex + 1}`,
          assigneeId: people[(index + actionIndex) % people.length]!.id,
          dueDate: `2026-${String((actionIndex % 6) + 6).padStart(2, "0")}-${String((index % 18) + 8).padStart(2, "0")}T12:00:00Z`,
          done: actionIndex === 0 && index % 2 === 0,
        })),
        comments: [
          buildComment(
            makeId("rcm", index + 1),
            owner.id,
            "Let’s keep this open until the linked controls have fresh operating evidence.",
            6 + (index % 9),
          ),
        ],
      },
      people[0]!.id,
      [buildActivity(`RSK-${String(index + 310).padStart(4, "0")}`, "risk", owner.id, "Risk re-assessed", -11 - index, 1200 + index)],
      -160 + index,
    );
  });
}
