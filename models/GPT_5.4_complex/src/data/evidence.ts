import { createRng } from "@/lib/random";
import { buildActivity, buildBase, makeId } from "@/data/shared";
import type { Control, Evidence, Person } from "@/types/domain";

const sources = ["AWS Config", "Okta", "GitHub", "Datadog", "Jamf", "Drata Import", "Manual Upload"];
const types = ["screenshot", "configuration", "policy", "log", "attestation", "report", "ticket"] as const;

export function buildEvidence(controls: Control[], people: Person[]) {
  const rng = createRng("evidence");
  return Array.from({ length: 225 }, (_, index) => {
    const linkedControls = rng.pickMany(controls, rng.int(1, 4)).map((control) => control.id);
    const days = index < 25 ? rng.int(1, 28) : rng.int(31, 90);
    const status =
      days <= 7 ? "expired" : days <= 30 ? "expiring_soon" : index % 11 === 0 ? "missing" : "current";
    const owner = people[(index + 3) % people.length]!;
    return buildBase<Evidence>(
      {
        id: makeId("evd", index + 1),
        kind: "evidence",
        name: `Evidence package ${index + 1}`,
        type: types[index % types.length]!,
        controlIds: linkedControls,
        status,
        lastCollected: `2026-${String((index % 5) + 1).padStart(2, "0")}-${String((index % 20) + 4).padStart(2, "0")}T10:00:00Z`,
        nextDue: `2026-${String((((index + 2) % 6) + 6)).padStart(2, "0")}-${String((days % 27) + 1).padStart(2, "0")}T10:00:00Z`,
        ownerId: owner.id,
        source: sources[index % sources.length]!,
      },
      people[0]!.id,
      [buildActivity(makeId("evd", index + 1), "evidence", owner.id, "Collected evidence", -4 - (index % 15), 800 + index)],
      -150 + (index % 60),
    );
  });
}
