import type { Evidence, EvidenceStatus } from "../types";
import { controls } from "./controls";
import { makeDate, pickMany } from "./seed";

const types: Evidence["type"][] = [
  "screenshot",
  "config_export",
  "policy_doc",
  "log_sample",
  "attestation",
  "report",
  "ticket"
];

const sources = ["AWS Config", "Datadog", "Okta", "GitHub", "Jira", "SIEM", "Runbook Export"];

function statusFromDue(index: number): EvidenceStatus {
  if (index < 20) {
    return "expiring_soon";
  }
  if (index >= 220) {
    return "expired";
  }
  return "current";
}

export const evidence: Evidence[] = Array.from({ length: 225 }, (_, index) => {
  const id = `EVD-${(7000 + index).toString().padStart(5, "0")}`;
  const linked = pickMany(controls, `evidence-controls-${index}`, (index % 4) + 1);
  const dueOffset = index < 25 ? index + 1 : (index % 85) + 6;
  linked.forEach((control) => {
    control.evidenceIds.push(id);
  });
  return {
    id,
    name: `Evidence package ${index + 1}`,
    type: types[index % types.length] as Evidence["type"],
    status: statusFromDue(index),
    ownerId: `PER-0${((index % 10) + 1).toString().padStart(2, "0")}`,
    controlIds: linked.map((item) => item.id),
    source: sources[index % sources.length] as string,
    lastCollectedAt: makeDate(-35 + (index % 20)),
    nextDueAt: makeDate(dueOffset),
    createdAt: makeDate(-120 + (index % 90)),
    updatedAt: makeDate(-10 + (index % 8)),
    createdBy: "PER-001",
    activity: []
  };
});
