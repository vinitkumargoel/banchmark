import type { Incident } from "../types";
import { makeDate, pickFrom } from "./seed";

const titles = [
  "Brief degradation in API auth path",
  "Unauthorized read on staging bucket discovered by routine review",
  "Vendor outage affecting customer notifications",
  "MFA challenge bypass attempt blocked by WAF",
  "Delayed incident escalation in support handoff"
];

const severities: Incident["severity"][] = ["sev1", "sev2", "sev3", "sev4"];
const states: Incident["state"][] = ["open", "investigating", "mitigated", "resolved", "closed"];

export const incidents: Incident[] = Array.from({ length: 25 }, (_, index) => {
  const id = `INC-${(1900 + index).toString().padStart(4, "0")}`;
  const detectedOffset = -260 + index * 10;
  const mitigatedAt = makeDate(detectedOffset + 1 + (index % 3));
  const resolvedAt = makeDate(detectedOffset + 2 + (index % 6));
  const closedAt = makeDate(detectedOffset + 5 + (index % 8));
  const state = states[index % states.length] as Incident["state"];
  const optionalDates =
    state === "open" || state === "investigating"
      ? {}
      : state === "mitigated"
        ? { mitigatedAt }
        : state === "resolved"
          ? { mitigatedAt, resolvedAt }
          : { mitigatedAt, resolvedAt, closedAt };
  return {
    id,
    code: id,
    title: pickFrom(titles, `inc-${index}`),
    severity: severities[index % severities.length] as Incident["severity"],
    state,
    ownerId: `PER-0${((index % 9) + 1).toString().padStart(2, "0")}`,
    detectedAt: makeDate(detectedOffset),
    ...optionalDates,
    affectedSystems: ["Identity API", "Notification worker"],
    postMortem: "Root cause identified and preventative changes scheduled for next sprint.",
    timeline: [
      { id: `${id}-t1`, at: makeDate(detectedOffset), state: "open", note: "Incident created." },
      { id: `${id}-t2`, at: mitigatedAt, state: "mitigated", note: "Containment actions completed." },
      { id: `${id}-t3`, at: resolvedAt, state: "resolved", note: "Customer impact resolved." }
    ],
    createdAt: makeDate(detectedOffset),
    updatedAt: makeDate(detectedOffset + 8),
    createdBy: "PER-001",
    activity: []
  };
});
