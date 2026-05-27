import type { Audit, AuditState, FrameworkKey, IncidentSeverity } from "../types";

interface AuditSeed {
  name: string;
  frameworkKey: FrameworkKey;
  state: AuditState;
  leadAuditor: string;
  ownerId: string;
  findingsCount: number;
  evidenceRequestCount: number;
}

const auditSeeds: AuditSeed[] = [
  { name: "SOC 2 Type II 2026", frameworkKey: "soc2", state: "fieldwork", leadAuditor: "Jane Miller (Deloitte)", ownerId: "p01", findingsCount: 8, evidenceRequestCount: 45 },
  { name: "ISO 27001 Surveillance Audit", frameworkKey: "iso27001", state: "fieldwork", leadAuditor: "Robert Chen (EY)", ownerId: "p08", findingsCount: 5, evidenceRequestCount: 32 },
  { name: "HIPAA Security Rule Assessment", frameworkKey: "hipaa", state: "scoping", leadAuditor: "Lisa Park (KPMG)", ownerId: "p01", findingsCount: 0, evidenceRequestCount: 0 },
  { name: "SOC 2 Type II 2025 Remediation", frameworkKey: "soc2", state: "remediation", leadAuditor: "Jane Miller (Deloitte)", ownerId: "p07", findingsCount: 3, evidenceRequestCount: 12 },
  { name: "PCI DSS v4.0 Assessment", frameworkKey: "pci_dss", state: "issued", leadAuditor: "Michael Torres (PwC)", ownerId: "p07", findingsCount: 6, evidenceRequestCount: 38 },
  { name: "GDPR Compliance Review 2024", frameworkKey: "gdpr", state: "closed", leadAuditor: "Anna Schmidt (Baker McKenzie)", ownerId: "p12", findingsCount: 2, evidenceRequestCount: 20 },
];

function generateFindings(auditIdx: number, count: number) {
  const severities: IncidentSeverity[] = ["sev1", "sev2", "sev3", "sev4"];
  return Array.from({ length: count }, (_, i) => ({
    id: `af-${auditIdx}-${i}`,
    severity: severities[(auditIdx + i) % severities.length]!,
    controlId: `CTL-${String(((auditIdx * 7 + i * 13) % 120) + 1).padStart(5, "0")}`,
    description: `Finding ${i + 1}: Control implementation gap identified during audit`,
    response: i < count - 2 ? "Remediation in progress" : "Accepted risk",
    remediationDue: new Date(Date.now() + ((i * 15 + 30) * 86400000)).toISOString(),
    status: i < count - 2 ? ("in_progress" as const) : ("accepted" as const),
  }));
}

function generateEvidenceRequests(auditIdx: number, count: number) {
  const statuses = ["requested", "provided", "accepted", "rejected"] as const;
  return Array.from({ length: count }, (_, i) => ({
    id: `er-${auditIdx}-${i}`,
    controlId: `CTL-${String(((auditIdx * 5 + i * 11) % 120) + 1).padStart(5, "0")}`,
    description: `Evidence request ${i + 1}: Provide documentation for control assessment`,
    status: statuses[(auditIdx + i) % statuses.length]!,
    requestedAt: new Date(Date.now() - ((count - i) * 2 * 86400000)).toISOString(),
    ...(i < count - 5 ? { providedAt: new Date(Date.now() - ((count - i - 1) * 86400000)).toISOString() } : {}),
    ...(i < count - 8 ? { resolvedAt: new Date(Date.now() - ((count - i - 2) * 86400000)).toISOString() } : {}),
  }));
}

export function createAudits(): Audit[] {
  return auditSeeds.map((seed, i) => {
    const createdAt = new Date(Date.now() - ((i * 60 + 90) * 86400000)).toISOString();
    const scopeStart = new Date(Date.now() - ((i * 30 + 30) * 86400000)).toISOString();
    const scopeEnd = new Date(Date.now() + ((i * 15 + 60) * 86400000)).toISOString();

    return {
      id: `AUD-${String(i + 1).padStart(5, "0")}`,
      name: seed.name,
      frameworkKey: seed.frameworkKey,
      state: seed.state,
      leadAuditor: seed.leadAuditor,
      ownerId: seed.ownerId,
      scopeStart,
      scopeEnd,
      findings: generateFindings(i, seed.findingsCount),
      evidenceRequests: generateEvidenceRequests(i, seed.evidenceRequestCount),
      createdAt,
      updatedAt: createdAt,
      activity: [],
    };
  });
}
