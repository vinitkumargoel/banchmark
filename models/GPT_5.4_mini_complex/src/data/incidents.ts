import type { Incident } from "@/types";
import { dateForIndex, makeId } from "./shared";
import { people } from "./people";

const titles = [
  "Brief degradation in API auth path",
  "Unauthorized read on staging bucket discovered by routine review",
  "Vendor outage affecting customer notifications",
  "Spike in failed login attempts from one region",
  "Misrouted webhook retries created duplicate tickets",
];

const severities: Incident["severity"][] = ["sev1", "sev2", "sev3", "sev4", "sev3"];
const states: Incident["state"][] = ["open", "investigating", "mitigated", "resolved", "closed"];

export function buildIncidents(): Record<string, Incident> {
  const personIds = Object.keys(people);
  return Object.fromEntries(
    Array.from({ length: 25 }, (_, index) => {
      const id = makeId("INC", index);
      const createdAt = dateForIndex(-240 + index * 10);
      const timeline = states.slice(0, (index % states.length) + 1).map((state, step) => ({
        id: `${id}-t-${step + 1}`,
        title: `${state.charAt(0).toUpperCase() + state.slice(1)} checkpoint`,
        createdAt: dateForIndex(-240 + index * 10 + step * 2),
        actorId: personIds[(index + step) % personIds.length]!,
      }));
      const state = states[index % states.length]!;
      const mitigatedAt = state === "mitigated" || state === "resolved" || state === "closed" ? dateForIndex(-240 + index * 10 + 2) : null;
      const resolvedAt = state === "resolved" || state === "closed" ? dateForIndex(-240 + index * 10 + 5) : null;
      const closedAt = state === "closed" ? dateForIndex(-240 + index * 10 + 8) : null;
      return [
        id,
        {
          id,
          createdAt,
          updatedAt: createdAt,
          createdBy: personIds[index % personIds.length]!,
          activity: [],
          title: titles[index % titles.length]!,
          severity: severities[index % severities.length]!,
          state,
          ownerId: personIds[(index + 1) % personIds.length]!,
          detectedAt: createdAt,
          ...(mitigatedAt ? { mitigatedAt } : {}),
          ...(resolvedAt ? { resolvedAt } : {}),
          ...(closedAt ? { closedAt } : {}),
          affected: ["auth service", "notifications", "customer portal"].slice(0, 1 + (index % 3)),
          postMortem: "Root cause, remediation, and follow-up actions were documented in the incident review.",
          timeline,
        },
      ];
    }),
  );
}

export const incidents = buildIncidents();
