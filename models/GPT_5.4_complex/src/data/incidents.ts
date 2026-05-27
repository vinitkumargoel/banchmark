import { buildActivity, buildBase, makeId } from "@/data/shared";
import type { Incident, Person } from "@/types/domain";

const titles = [
  "Brief degradation in API auth path",
  "Unauthorized read on staging bucket discovered by routine review",
  "Vendor outage affecting customer notifications",
  "Certificate renewal missed on internal support tool",
  "Excessive error rate during region failover test",
];

export function buildIncidents(people: Person[]) {
  const states: Incident["state"][] = ["open", "investigating", "mitigated", "resolved", "closed"];
  const severities: Incident["severity"][] = ["sev1", "sev2", "sev3", "sev4"];
  return Array.from({ length: 25 }, (_, index) => {
    const owner = people[(index + 4) % people.length]!;
    return buildBase<Incident>(
      {
        id: makeId("inc", index + 1),
        kind: "incident",
        title: `${titles[index % titles.length]} ${index + 1}`,
        severity: severities[index % severities.length]!,
        state: states[index % states.length]!,
        ownerId: owner.id,
        detectedAt: `2026-${String((index % 9) + 1).padStart(2, "0")}-${String((index % 20) + 1).padStart(2, "0")}T05:00:00Z`,
        ...(index % 5 > 1
          ? {
              mitigatedAt: `2026-${String((index % 9) + 1).padStart(2, "0")}-${String((index % 20) + 1).padStart(2, "0")}T09:00:00Z`,
            }
          : {}),
        ...(index % 5 > 2
          ? {
              resolvedAt: `2026-${String((index % 9) + 1).padStart(2, "0")}-${String((index % 20) + 1).padStart(2, "0")}T16:00:00Z`,
            }
          : {}),
        summary: "Incident handled through the security response process with customer impact assessed and documented.",
        affectedSystems: ["Auth API", "Customer notifications", "Staging storage"].slice(0, (index % 3) + 1),
        postMortem: "Action items were assigned, communication templates were updated, and the control owner linked the corrective evidence.",
        timeline: Array.from({ length: 4 }, (_, stepIndex) => ({
          id: makeId("itl", index * 4 + stepIndex + 1),
          title: ["Detected", "Declared", "Mitigated", "Closed"][stepIndex]!,
          at: `2026-${String((index % 9) + 1).padStart(2, "0")}-${String((index % 20) + 1).padStart(2, "0")}T${String(6 + stepIndex * 3).padStart(2, "0")}:00:00Z`,
        })),
      },
      people[0]!.id,
      [buildActivity(makeId("inc", index + 1), "incident", owner.id, "Timeline updated", -14 - index, 1900 + index)],
      -180 + index * 4,
    );
  });
}
