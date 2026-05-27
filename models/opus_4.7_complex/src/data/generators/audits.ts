// file: src/data/generators/audits.ts
import type { Audit, Finding, EvidenceRequest, AuditMilestone, AuditStateStamp } from "@/types/audits";
import type { AuditState, EvidenceRequestStatus, FindingSeverity, FindingStatus, FrameworkKey } from "@/types/enums";
import { AUDIT_STATE_ORDER } from "@/types/enums";
import type { Control } from "@/types/controls";
import type { Person } from "@/types/people";
import { code, isoDaysAgo, isoOffsetDays, pick, randInt, weighted, type Rng } from "../seed";
import { activityEvent } from "../activity-util";

interface ASeed { name: string; framework: FrameworkKey; state: AuditState; firm: string }
const SEED: ASeed[] = [
  { name: "SOC 2 Type II 2026", framework: "soc2", state: "fieldwork", firm: "Prescient Assurance" },
  { name: "ISO 27001 Surveillance 2026", framework: "iso27001", state: "fieldwork", firm: "BSI Group" },
  { name: "HIPAA Security Assessment 2026", framework: "hipaa", state: "scoping", firm: "Coalfire" },
  { name: "PCI-DSS v4.0 Assessment", framework: "pci_dss", state: "remediation", firm: "SecureWorks" },
  { name: "ISO 27001 Recertification 2025", framework: "iso27001", state: "issued", firm: "BSI Group" },
  { name: "SOC 2 Type II 2024", framework: "soc2", state: "closed", firm: "Prescient Assurance" },
];
const AUDITORS = ["E. Vance", "M. Castellanos", "P. Okonkwo", "S. Aldridge"];
const SEV_W: ReadonlyArray<readonly [FindingSeverity, number]> = [["low", 45], ["medium", 32], ["high", 18], ["critical", 5]];
const REQ_W: ReadonlyArray<readonly [EvidenceRequestStatus, number]> = [["requested", 30], ["provided", 30], ["accepted", 30], ["rejected", 10]];

function findingStatusFor(state: AuditState, rng: Rng): FindingStatus {
  if (state === "closed" || state === "issued") return pick(rng, ["resolved", "accepted"] as FindingStatus[]);
  if (state === "remediation") return weighted(rng, [["in_remediation", 60], ["open", 25], ["resolved", 15]] as ReadonlyArray<readonly [FindingStatus, number]>);
  return weighted(rng, [["open", 55], ["in_remediation", 35], ["resolved", 10]] as ReadonlyArray<readonly [FindingStatus, number]>);
}

function stateHistory(state: AuditState, rng: Rng): AuditStateStamp[] {
  const idx = AUDIT_STATE_ORDER.indexOf(state);
  return AUDIT_STATE_ORDER.slice(0, idx + 1).map((s, i) => ({ state: s, at: isoDaysAgo(120 - i * 22 - randInt(rng, 0, 6), rng) }));
}

export function genAudits(rng: Rng, controls: Control[], people: Person[]): Audit[] {
  return SEED.map((a, i) => {
    const owner = pick(rng, people);
    const id = `aud-${i + 1}`;
    const codeStr = code("AUD", i + 1, 3);
    const findingCount = a.state === "remediation" || a.state === "issued" ? randInt(rng, 5, 9) : randInt(rng, 2, 6);
    const findings: Finding[] = Array.from({ length: findingCount }, (_, fi) => {
      const c = pick(rng, controls);
      return {
        id: `fnd-${id}-${fi}`,
        code: `F-${i + 1}.${fi + 1}`,
        title: `Gap observed in ${c.name.toLowerCase()}`,
        severity: weighted(rng, SEV_W),
        controlId: c.id,
        response: "Management acknowledges the finding and has scheduled remediation.",
        remediationDue: isoOffsetDays(randInt(rng, -20, 60), rng),
        status: findingStatusFor(a.state, rng),
      };
    });
    const reqCount = randInt(rng, 8, 16);
    const evidenceRequests: EvidenceRequest[] = Array.from({ length: reqCount }, (_, ri) => {
      const c = pick(rng, controls);
      return { id: `er-${id}-${ri}`, name: `Provide evidence for ${c.code}`, status: weighted(rng, REQ_W), controlId: c.id, requestedAt: isoDaysAgo(randInt(rng, 5, 60), rng) };
    });
    const milestones: AuditMilestone[] = [
      { id: `ms-${id}-1`, name: "Kickoff & scoping", date: isoDaysAgo(90, rng), ownerId: owner.id, done: true },
      { id: `ms-${id}-2`, name: "Evidence collection complete", date: isoOffsetDays(randInt(rng, -10, 20), rng), ownerId: owner.id, done: a.state !== "scoping" },
      { id: `ms-${id}-3`, name: "Draft report review", date: isoOffsetDays(randInt(rng, 20, 50), rng), ownerId: owner.id, done: a.state === "issued" || a.state === "closed" },
      { id: `ms-${id}-4`, name: "Final report issued", date: isoOffsetDays(randInt(rng, 50, 80), rng), ownerId: owner.id, done: a.state === "closed" },
    ];
    const createdAt = isoDaysAgo(randInt(rng, 100, 160), rng);
    return {
      id,
      code: codeStr,
      name: a.name,
      framework: a.framework,
      state: a.state,
      leadAuditor: pick(rng, AUDITORS),
      firmName: a.firm,
      ownerId: owner.id,
      scopeStart: isoDaysAgo(randInt(rng, 80, 120), rng),
      scopeEnd: isoOffsetDays(randInt(rng, 10, 60), rng),
      findings,
      evidenceRequests,
      milestones,
      stateHistory: stateHistory(a.state, rng),
      createdAt,
      updatedAt: isoDaysAgo(randInt(rng, 1, 20), rng),
      createdBy: owner.id,
      activity: [activityEvent("created", owner.id, createdAt, `opened ${a.name}`, "audit", id, codeStr)],
    };
  });
}
