// file: src/data/audits.ts
import type { Audit, EvidenceRequest } from "../types";
import { createRng, randomDate, pick, randomInt } from "./seed";
import { people } from "./people";
import { controls } from "./controls";

const rng = createRng(11111);
const now = new Date().toISOString();
const controlIds = controls.map((c) => c.id);

const auditTemplates = [
  { name: "SOC 2 Type II 2026", framework: "soc2" as const, state: "fieldwork" as const },
  { name: "ISO 27001 Surveillance Audit", framework: "iso27001" as const, state: "fieldwork" as const },
  { name: "HIPAA Security Assessment 2026", framework: "hipaa" as const, state: "scoping" as const },
  { name: "PCI DSS v4.0 Assessment", framework: "pci_dss" as const, state: "remediation" as const },
  { name: "GDPR Compliance Audit 2025", framework: "gdpr" as const, state: "issued" as const },
  { name: "SOC 2 Type II 2025", framework: "soc2" as const, state: "closed" as const },
];

function generateAudits(): Audit[] {
  const ownerIds = people.map((p) => p.id);

  return auditTemplates.map((at, i) => {
    const findingCount = randomInt(3, 15, rng);
    const evReqCount = randomInt(5, 20, rng);

    return {
      id: `AUD-${String(i + 1).padStart(5, "0")}`,
      name: at.name,
      frameworkKey: at.framework,
      state: at.state,
      leadAuditor: pick(["James Whitmore, CPA", "Maria Santos, CISA", "Anand Krishnan, QSA", "Laura Beckett, ISO Lead Auditor"], rng),
      internalOwnerId: pick(ownerIds, rng),
      scopeWindow: {
        start: randomDate(150, 300, rng),
        end: randomDate(7, 60, rng),
      },
      findings: Array.from({ length: findingCount }, (_, j) => ({
        id: `FND-${String(i + 1).padStart(3, "0")}-${j + 1}`,
        severity: pick(["sev2", "sev3", "sev4", "sev4"] as const, rng),
        title: `Finding #${j + 1}`,
        description: `Sample audit finding description for ${at.name}`,
        controlId: pick(controlIds, rng),
        response: "Under review by internal team",
        remediationDueDate: randomDate(7, 60, rng),
        status: pick(["open", "in_progress", "resolved"] as const, rng),
      })),
      evidenceRequests: Array.from({ length: evReqCount }, (_, j) => {
        const hasProvided = Math.random() > 0.5;
        const er: EvidenceRequest = {
          id: `EVREQ-${String(i + 1).padStart(3, "0")}-${j + 1}`,
          controlId: pick(controlIds, rng),
          description: `Please provide evidence for control testing`,
          status: pick(["requested", "provided", "accepted", "rejected"] as const, rng),
          dueDate: randomDate(7, 60, rng),
        };
        if (hasProvided) {
          er.providedAt = randomDate(1, 30, rng);
        }
        return er;
      }),
      milestones: [
        { label: "Kick-off", date: randomDate(120, 150, rng), completed: true },
        { label: "Fieldwork", date: randomDate(60, 120, rng), completed: at.state !== "scoping" },
        { label: "Draft Report", date: randomDate(30, 60, rng), completed: at.state !== "scoping" && at.state !== "fieldwork" },
        { label: "Final Report", date: randomDate(-5, 30, rng), completed: at.state === "issued" || at.state === "closed" },
        { label: "Close", date: randomDate(-30, -5, rng), completed: at.state === "closed" },
      ],
      activity: [],
      createdAt: randomDate(60, 365, rng),
      updatedAt: now,
      createdBy: "P-00001",
    };
  });
}

export const audits: Audit[] = generateAudits();