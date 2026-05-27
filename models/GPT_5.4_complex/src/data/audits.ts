import { buildActivity, buildBase, makeId } from "@/data/shared";
import type { Audit, Control, FrameworkKey, Person } from "@/types/domain";

const auditSeed: Array<[string, FrameworkKey, Audit["state"]]> = [
  ["SOC 2 Type II 2026", "soc2", "fieldwork"],
  ["ISO 27001 Surveillance 2026", "iso27001", "fieldwork"],
  ["HIPAA 2026", "hipaa", "scoping"],
  ["PCI Readiness Review", "pci_dss", "remediation"],
  ["GDPR Processor Review", "gdpr", "issued"],
  ["SOC 2 Type II 2025", "soc2", "closed"],
];

export function buildAudits(controls: Control[], people: Person[]) {
  return auditSeed.map<Audit>(([name, framework, state], index) => {
    const owner = people[(index + 1) % people.length]!;
    return buildBase(
      {
        id: makeId("aud", index + 1),
        kind: "audit",
        name,
        framework,
        state,
        leadAuditor: ["A-Labs Assurance", "Northline CPA", "Gatehouse Audit"][index % 3]!,
        ownerId: owner.id,
        scopeStart: `2026-0${(index % 4) + 1}-01T12:00:00Z`,
        scopeEnd: `2026-0${(index % 4) + 2}-28T12:00:00Z`,
        nextMilestone: `2026-0${(index % 5) + 6}-15T12:00:00Z`,
        findings: Array.from({ length: 3 + (index % 3) }, (_, findingIndex) => ({
          id: makeId("afd", index * 10 + findingIndex + 1),
          title: `Finding ${findingIndex + 1} for ${name}`,
          severity: (["critical", "high", "medium", "low"] as const)[(findingIndex + index) % 4]!,
          controlId: controls[(index * 8 + findingIndex) % controls.length]!.id,
          response: "Management agreed to remediate and provide updated evidence in the next operating window.",
          remediationDue: `2026-0${(findingIndex % 4) + 7}-11T12:00:00Z`,
          status: (["open", "accepted", "closed"] as const)[findingIndex % 3]!,
        })),
        evidenceRequests: Array.from({ length: 8 }, (_, requestIndex) => ({
          id: makeId("aer", index * 8 + requestIndex + 1),
          title: `Evidence request ${requestIndex + 1}`,
          status: (["requested", "provided", "accepted", "rejected"] as const)[requestIndex % 4]!,
          ownerId: people[(index + requestIndex) % people.length]!.id,
        })),
        timeline: [
          buildActivity(makeId("aud", index + 1), "audit", owner.id, "Audit status updated", -20 + index, 1700 + index),
          buildActivity(makeId("aud", index + 1), "audit", owner.id, "Milestone scheduled", -8 + index, 1760 + index),
        ],
        milestones: Array.from({ length: 4 }, (_, milestoneIndex) => ({
          id: makeId("ams", index * 4 + milestoneIndex + 1),
          title: ["Kickoff", "Testing", "Readout", "Report"][milestoneIndex]!,
          date: `2026-0${(milestoneIndex % 4) + 5}-1${milestoneIndex}T12:00:00Z`,
        })),
      },
      people[0]!.id,
      [buildActivity(makeId("aud", index + 1), "audit", owner.id, "Audit created", -90 + index, 1650 + index)],
      -120 + index,
    );
  });
}
