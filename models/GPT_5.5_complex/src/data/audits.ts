import type { Audit, AuditState, Control, Evidence, FrameworkKey } from "../types/domain";
import { baseEntity, id, iso, pick } from "./helpers";

const auditSpecs: Array<[string, AuditState, FrameworkKey]> = [
  ["SOC 2 Type II 2026", "fieldwork", "soc2"],
  ["ISO 27001 surveillance", "fieldwork", "iso27001"],
  ["HIPAA 2026 readiness", "scoping", "hipaa"],
  ["GDPR processor review", "remediation", "gdpr"],
  ["PCI-DSS merchant audit", "issued", "pci_dss"],
  ["SOC 2 bridge letter", "closed", "soc2"],
];

export function makeAudits(controls: Control[], evidence: Evidence[]): Audit[] {
  return auditSpecs.map(([name, state, frameworkKey], index) => ({
    ...baseEntity(id("AUD", index + 1, 3), pick(["PER-003", "PER-002", "PER-008"], index), -140 + index),
    name,
    frameworkKey,
    state,
    externalAuditor: pick(["Kite Assurance", "Northstar CPA", "Boreal Advisory"], index),
    ownerId: pick(["PER-003", "PER-002", "PER-008"], index),
    scopeStart: iso(-45 + index * 10),
    scopeEnd: iso(38 + index * 15),
    findings: Array.from({ length: 2 + (index % 4) }, (_, offset) => ({
      id: id("FND", index * 10 + offset + 1, 4),
      severity: pick(["low", "medium", "high", "critical"] as const, index + offset),
      controlId: pick(controls, index * 8 + offset).id,
      response: "Management response drafted and linked to remediation owner.",
      dueDate: iso(14 + index * 6 + offset),
      status: pick(["open", "responded", "accepted"], index + offset),
    })),
    evidenceRequests: Array.from({ length: 6 }, (_, offset) => ({
      id: id("REQ", index * 10 + offset + 1, 4),
      title: `Evidence request ${offset + 1} for ${name}`,
      status: pick(["requested", "provided", "accepted", "rejected"] as const, index + offset),
      evidenceId: pick(evidence, index * 13 + offset).id,
    })),
    milestones: Array.from({ length: 3 }, (_, offset) => ({
      id: id("MIL", index * 4 + offset + 1, 4),
      title: pick(["Planning lock", "Evidence due", "Management response"], offset),
      date: iso(7 + index * 8 + offset * 12),
      ownerId: pick(["PER-003", "PER-002", "PER-008"], index + offset),
    })),
  }));
}
