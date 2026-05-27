import type { Incident, IncidentSeverity, IncidentState } from "../types/domain";
import { activity, baseEntity, id, iso, pick } from "./helpers";

const titles = [
  "Brief degradation in API auth path",
  "Unauthorized read on staging bucket discovered by routine review",
  "Vendor outage affecting customer notifications",
  "Elevated error rate in billing export job",
  "Phishing report with credential submission",
  "Unexpected admin token use from new location",
] as const;
const states: IncidentState[] = ["open", "investigating", "mitigated", "resolved", "closed"];
const severities: IncidentSeverity[] = ["sev1", "sev2", "sev3", "sev4"];

export const incidentsData: Incident[] = Array.from({ length: 25 }, (_, index) => {
  const state = pick(states, index);
  const mitigatedAt = index % 5 > 1 ? iso(-20 + index, 3) : undefined;
  const resolvedAt = index % 5 > 2 ? iso(-18 + index, 5) : undefined;
  return {
    ...baseEntity(id("INC", 600 + index, 4), pick(["PER-001", "PER-004", "PER-009"], index), -260 + index * 5),
    title: `${pick(titles, index)} ${index > 5 ? `#${index + 1}` : ""}`.trim(),
    severity: pick(severities, index),
    state,
    ownerId: pick(["PER-001", "PER-004", "PER-009", "PER-012"], index),
    detectedAt: iso(-250 + index * 8),
    ...(mitigatedAt ? { mitigatedAt } : {}),
    ...(resolvedAt ? { resolvedAt } : {}),
    timeline: [
      activity(400 + index * 2, id("INC", 600 + index, 4), "incident", "Detected", "Incident opened from alert review."),
      activity(401 + index * 2, id("INC", 600 + index, 4), "incident", "Updated", "Responder added timeline notes."),
    ],
    affected: [pick(["API", "Notifications", "Billing export", "Staging"], index)],
    postMortem: "Root cause, customer impact, and corrective actions captured for leadership review.",
  };
});
