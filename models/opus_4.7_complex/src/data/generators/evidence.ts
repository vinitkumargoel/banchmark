// file: src/data/generators/evidence.ts
import type { Evidence } from "@/types/evidence";
import type { EvidenceStatus, EvidenceType } from "@/types/enums";
import type { Control } from "@/types/controls";
import type { Person } from "@/types/people";
import { code, isoDaysAgo, isoOffsetDays, pick, pickN, randInt, type Rng } from "../seed";
import { activityEvent } from "../activity-util";

const N = 225;

const TYPES: EvidenceType[] = ["screenshot", "configuration", "policy_doc", "log_sample", "attestation", "report", "ticket"];
const SOURCES = [
  "AWS Config", "Okta", "GitHub", "Datadog", "Jamf", "Vanta Collector", "CrowdStrike",
  "Snowflake", "Terraform Cloud", "Manual upload", "Jira", "Google Workspace",
];
const NAMES: Record<EvidenceType, string> = {
  screenshot: "Console screenshot",
  configuration: "Configuration export",
  policy_doc: "Signed policy document",
  log_sample: "Log sample",
  attestation: "Management attestation",
  report: "Scan report",
  ticket: "Remediation ticket",
};

function statusFor(i: number): EvidenceStatus {
  if (i < 25) return "expiring_soon";
  if (i < 45) return "expired";
  if (i < 58) return "missing";
  return "current";
}

export function genEvidence(rng: Rng, controls: Control[], people: Person[]): Evidence[] {
  return Array.from({ length: N }, (_, i) => {
    const type = pick(rng, TYPES);
    const status = statusFor(i);
    const owner = pick(rng, people);
    const linked = pickN(rng, controls, randInt(rng, 1, 4)).map((c) => c.id);
    const id = `evd-${i + 1}`;
    const codeStr = code("EVD", 1001 + i, 4);
    const collected = status === "missing" ? null : isoDaysAgo(randInt(rng, 5, 280), rng);
    let nextDue: string | null;
    if (status === "expiring_soon") nextDue = isoOffsetDays(randInt(rng, 1, 30), rng);
    else if (status === "expired") nextDue = isoDaysAgo(randInt(rng, 1, 70), rng);
    else if (status === "missing") nextDue = null;
    else nextDue = isoOffsetDays(randInt(rng, 31, 120), rng);
    const createdAt = collected ?? isoDaysAgo(randInt(rng, 30, 200), rng);
    const activity = [
      activityEvent("created", owner.id, createdAt, `added ${codeStr}`, "evidence", id, codeStr),
    ];
    if (collected) {
      activity.push(activityEvent("evidence_collected", owner.id, collected, `collected ${codeStr}`, "evidence", id, codeStr));
    }
    return {
      id,
      code: codeStr,
      name: `${NAMES[type]} — ${pick(rng, SOURCES)}`,
      type,
      status,
      controlIds: linked,
      ownerId: owner.id,
      source: pick(rng, SOURCES),
      lastCollected: collected,
      nextDue,
      createdAt,
      updatedAt: collected ?? createdAt,
      createdBy: owner.id,
      activity,
    };
  });
}
