import type { Audit, AuditState, FrameworkKey } from "../types";
import { controls } from "./controls";
import { makeDate, pickFrom } from "./seed";

const definitions: Array<{ name: string; framework: FrameworkKey; state: AuditState }> = [
  { name: "SOC 2 Type II 2026", framework: "soc2", state: "fieldwork" },
  { name: "ISO 27001 Surveillance 2026", framework: "iso27001", state: "fieldwork" },
  { name: "HIPAA Program 2026", framework: "hipaa", state: "scoping" },
  { name: "GDPR Gap Remediation", framework: "gdpr", state: "remediation" },
  { name: "PCI-DSS QSA Assessment", framework: "pci_dss", state: "issued" },
  { name: "SOC 2 Type II 2025", framework: "soc2", state: "closed" }
];

const requestStates: Audit["evidenceRequests"][number]["status"][] = ["requested", "provided", "accepted", "rejected"];
const findingSeverity: Audit["findings"][number]["severity"][] = ["critical", "high", "medium", "low"];

export const audits: Audit[] = definitions.map((seed, index) => {
  const id = `AUD-${(index + 1).toString().padStart(3, "0")}`;
  return {
    id,
    name: seed.name,
    framework: seed.framework,
    state: seed.state,
    leadAuditor: pickFrom(["Kite & Finch LLP", "Beacon Assurance", "Northline Auditors"], `aud-${index}`),
    ownerId: `PER-0${((index % 7) + 1).toString().padStart(2, "0")}`,
    scopeStartAt: makeDate(-30 + index * 20),
    scopeEndAt: makeDate(30 + index * 15),
    findings: Array.from({ length: 4 + (index % 3) }, (_, findingIndex) => {
      const control = controls[(index * 9 + findingIndex) % controls.length];
      return {
        id: `${id}-FND-${findingIndex + 1}`,
        title: `Finding ${findingIndex + 1} for ${seed.name}`,
        severity: findingSeverity[(findingIndex + index) % findingSeverity.length] as Audit["findings"][number]["severity"],
        controlId: control?.id ?? controls[0]?.id ?? "CTL-04219",
        response: "Owner assigned and remediation tracked in controls backlog.",
        remediationDueAt: makeDate(12 + findingIndex * 10 + index),
        status: findingIndex % 3 === 0 ? "open" : findingIndex % 3 === 1 ? "in_progress" : "closed"
      };
    }),
    evidenceRequests: Array.from({ length: 8 }, (_, reqIndex) => {
      const control = controls[(index * 5 + reqIndex) % controls.length];
      return {
        id: `${id}-REQ-${reqIndex + 1}`,
        title: `Evidence request ${reqIndex + 1}`,
        status: requestStates[(reqIndex + index) % requestStates.length] as Audit["evidenceRequests"][number]["status"],
        controlId: control?.id ?? controls[0]?.id ?? "CTL-04219"
      };
    }),
    milestones: Array.from({ length: 5 }, (_, mIndex) => ({
      id: `${id}-MS-${mIndex + 1}`,
      title: ["Kickoff", "Sampling", "Interviews", "Draft report", "Final report"][mIndex] ?? "Milestone",
      at: makeDate(-15 + mIndex * 12 + index)
    })),
    createdAt: makeDate(-160 + index * 7),
    updatedAt: makeDate(-6 + index),
    createdBy: "PER-001",
    activity: []
  };
});
