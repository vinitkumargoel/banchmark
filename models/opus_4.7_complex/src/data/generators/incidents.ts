// file: src/data/generators/incidents.ts
import type { Incident, IncidentTimelineEntry, IncidentStateStamp } from "@/types/incidents";
import type { IncidentSeverity, IncidentState } from "@/types/enums";
import { INCIDENT_STATE_ORDER } from "@/types/enums";
import type { Control } from "@/types/controls";
import type { Person } from "@/types/people";
import { isoDaysAgo, pick, pickN, randInt, weighted, type Rng, NOW, code } from "../seed";
import { activityEvent } from "../activity-util";

const TITLES = [
  "Brief degradation in API auth path", "Unauthorized read on staging bucket discovered by routine review",
  "Vendor outage affecting customer notifications", "Elevated 5xx errors after deploy rollback",
  "Phishing email reported by multiple employees", "Expired TLS certificate on internal dashboard",
  "Misconfigured S3 bucket policy flagged by scanner", "Suspicious login from unrecognized geography",
  "Database failover during maintenance window", "Leaked API key found in a public gist",
  "DDoS traffic spike mitigated at the edge", "Privilege escalation attempt blocked by WAF",
  "Customer data export delayed by queue backlog", "Stale access token used after offboarding",
  "Dependency vulnerability requiring emergency patch", "Payment webhook signature mismatch",
  "Backup job silently failing for 48 hours", "Internal tool exposed without authentication",
  "Rate limiter misconfiguration caused throttling", "Email deliverability drop after a DNS change",
  "Unexpected data retention beyond policy window", "Secrets manager outage impacting deploys",
  "Cross-region replication lag alert", "Endpoint malware detection on a laptop",
  "Accidental production database write from a script",
];
const SYSTEMS = ["api-gateway", "auth-service", "billing", "data-pipeline", "edge-cdn", "primary-db", "notifications", "ci-runner", "object-store"];
const SEV_W: ReadonlyArray<readonly [IncidentSeverity, number]> = [["sev1", 8], ["sev2", 22], ["sev3", 40], ["sev4", 30]];
const STATE_W: ReadonlyArray<readonly [IncidentState, number]> = [["open", 8], ["investigating", 12], ["mitigated", 12], ["resolved", 28], ["closed", 40]];

const hoursAfter = (iso: string, h: number): string => new Date(new Date(iso).getTime() + h * 3_600_000).toISOString();

export function genIncidents(rng: Rng, controls: Control[], people: Person[]): Incident[] {
  return TITLES.map((title, i) => {
    const severity = weighted(rng, SEV_W);
    const state = weighted(rng, STATE_W);
    const owner = pick(rng, people);
    const id = `inc-${i + 1}`;
    const codeStr = code("INC", i + 1, 3);
    const detectedAt = isoDaysAgo(randInt(rng, 1, 270), rng);
    const reached = (s: IncidentState) => INCIDENT_STATE_ORDER.indexOf(state) >= INCIDENT_STATE_ORDER.indexOf(s);
    const mitigatedAt = reached("mitigated") ? hoursAfter(detectedAt, randInt(rng, 1, 30)) : null;
    const resolvedAt = reached("resolved") && mitigatedAt ? hoursAfter(mitigatedAt, randInt(rng, 2, 48)) : null;
    const idx = INCIDENT_STATE_ORDER.indexOf(state);
    const stamps: IncidentStateStamp[] = INCIDENT_STATE_ORDER.slice(0, idx + 1).map((s, k) => ({
      state: s,
      at: k === 0 ? detectedAt : k === 1 ? hoursAfter(detectedAt, 1) : mitigatedAt ?? hoursAfter(detectedAt, k * 4),
    }));
    const timeline: IncidentTimelineEntry[] = [
      { id: `tl-${id}-1`, at: detectedAt, text: "Alert fired and on-call paged.", authorId: owner.id },
      { id: `tl-${id}-2`, at: hoursAfter(detectedAt, 1), text: "Investigation started; scope being assessed.", authorId: pick(rng, people).id },
    ];
    if (mitigatedAt) timeline.push({ id: `tl-${id}-3`, at: mitigatedAt, text: "Mitigation applied; impact contained.", authorId: owner.id });
    if (resolvedAt) timeline.push({ id: `tl-${id}-4`, at: resolvedAt, text: "Service fully restored; monitoring for recurrence.", authorId: owner.id });
    return {
      id,
      code: codeStr,
      title,
      description: `${title}. Detected by monitoring and triaged by the on-call responder.`,
      severity,
      state,
      ownerId: owner.id,
      detectedAt,
      mitigatedAt,
      resolvedAt,
      affectedSystems: pickN(rng, SYSTEMS, randInt(rng, 1, 3)),
      affectedControlIds: pickN(rng, controls, randInt(rng, 0, 2)).map((c) => c.id),
      postmortem: resolvedAt ? "Root cause traced to a configuration change. Action items filed to add a regression guard and improve alerting." : null,
      timeline,
      stateHistory: stamps,
      createdAt: detectedAt,
      updatedAt: resolvedAt ?? mitigatedAt ?? detectedAt,
      createdBy: owner.id,
      activity: [activityEvent("created", owner.id, detectedAt, `declared ${codeStr}`, "incident", id, codeStr)],
    };
  }).filter((inc) => new Date(inc.detectedAt).getTime() <= NOW.getTime());
}
