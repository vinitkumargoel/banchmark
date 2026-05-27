import type { Audit, AuditState, FrameworkKey } from "../types";

function audit(
  id: string, name: string, auditor: string, state: AuditState,
  frameworkKey: FrameworkKey, startDate: string, endDate: string, leadId: string,
): Audit {
  return {
    id, name, auditor, state, frameworkKey, startDate, endDate, leadId,
    findings: [], evidenceRequests: [], activity: [],
    createdAt: "2024-01-10T09:00:00Z",
    updatedAt: "2024-10-15T09:00:00Z",
    createdBy: "P-001",
  };
}

const a1 = audit("AUD-001", "SOC 2 Type II Annual Audit 2024", "Prescient Assurance", "fieldwork", "soc2", "2024-10-01", "2025-01-31", "P-001");
a1.findings = [
  { id: "FND-001", auditId: "AUD-001", controlId: "CTL-04081", title: "Insider Threat Detection Not Implemented", description: "User behavior analytics program has not been implemented as required by the security policy.", severity: "high", status: "open", dueDate: "2025-01-15" },
  { id: "FND-002", auditId: "AUD-001", controlId: "CTL-04097", title: "CASB Not Deployed", description: "Cloud Access Security Broker has not been deployed for cloud application visibility and control.", severity: "medium", status: "open", dueDate: "2025-02-28" },
  { id: "FND-003", auditId: "AUD-001", controlId: "CTL-04066", title: "Security Exception Process Incomplete", description: "The security exception process lacks documented approval workflow and exception register.", severity: "low", status: "open", dueDate: "2025-01-31" },
  { id: "FND-004", auditId: "AUD-001", controlId: "CTL-04039", title: "Security Metrics Reporting Gap", description: "Security metrics were not reported to leadership for two consecutive months (July and August).", severity: "low", status: "remediated", dueDate: "2024-11-30" },
];
a1.evidenceRequests = [
  { id: "ER-001", auditId: "AUD-001", title: "Access Review Records Q3", description: "Provide complete Q3 access review records including manager attestations and revocation tickets.", requestedById: "P-001", assignedToId: "P-005", status: "accepted", dueDate: "2024-11-01", controlIds: ["CTL-04003"] },
  { id: "ER-002", auditId: "AUD-001", title: "Vulnerability Management Reports", description: "Provide vulnerability scan reports and remediation records for the audit period.", requestedById: "P-001", assignedToId: "P-009", status: "accepted", dueDate: "2024-11-01", controlIds: ["CTL-04004"] },
  { id: "ER-003", auditId: "AUD-001", title: "Security Training Completion", description: "Provide LMS completion report showing security awareness training completion rates.", requestedById: "P-001", assignedToId: "P-002", status: "provided", dueDate: "2024-11-15", controlIds: ["CTL-04005"] },
  { id: "ER-004", auditId: "AUD-001", title: "Incident Response Records", description: "Provide records of any security incidents and response activities during the audit period.", requestedById: "P-001", assignedToId: "P-001", status: "accepted", dueDate: "2024-11-15", controlIds: ["CTL-04006", "CTL-04037"] },
  { id: "ER-005", auditId: "AUD-001", title: "Change Management Evidence", description: "Provide sample of production change records showing approval workflow.", requestedById: "P-001", assignedToId: "P-004", status: "requested", dueDate: "2024-12-01", controlIds: ["CTL-04009"] },
  { id: "ER-006", auditId: "AUD-001", title: "Vendor Assessment Records", description: "Provide vendor risk assessment reports and SOC 2 reports from critical vendors.", requestedById: "P-001", assignedToId: "P-002", status: "requested", dueDate: "2024-12-01", controlIds: ["CTL-04011"] },
  { id: "ER-007", auditId: "AUD-001", title: "Encryption Configuration Evidence", description: "Screenshots and configuration exports showing encryption at rest and in transit.", requestedById: "P-001", assignedToId: "P-003", status: "requested", dueDate: "2024-12-15", controlIds: ["CTL-04007", "CTL-04008"] },
  { id: "ER-008", auditId: "AUD-001", title: "RBAC Configuration Evidence", description: "Provide IAM policy exports and access matrix documentation.", requestedById: "P-001", assignedToId: "P-005", status: "rejected", dueDate: "2024-11-15", controlIds: ["CTL-04002"] },
];

const a2 = audit("AUD-002", "ISO 27001 Certification Audit", "BSI Group", "fieldwork", "iso27001", "2024-09-01", "2025-03-31", "P-001");
a2.findings = [
  { id: "FND-005", auditId: "AUD-002", controlId: "CTL-04029", title: "Data Classification Not Fully Implemented", description: "Data classification scheme is defined but not consistently applied to data repositories.", severity: "medium", status: "open", dueDate: "2025-02-28" },
  { id: "FND-006", auditId: "AUD-002", controlId: "CTL-04110", title: "Regulatory Monitoring Process Missing", description: "No formal process exists for monitoring and assessing regulatory changes.", severity: "low", status: "open", dueDate: "2025-03-31" },
];
a2.evidenceRequests = [
  { id: "ER-009", auditId: "AUD-002", title: "Risk Assessment Documentation", description: "Annual risk assessment report and risk register.", requestedById: "P-001", assignedToId: "P-001", status: "accepted", dueDate: "2024-10-01", controlIds: ["CTL-04027"] },
  { id: "ER-010", auditId: "AUD-002", title: "Policy Suite", description: "Complete information security policy documentation.", requestedById: "P-001", assignedToId: "P-001", status: "accepted", dueDate: "2024-10-01", controlIds: ["CTL-04026"] },
];

const a3 = audit("AUD-003", "HIPAA Security Rule Assessment", "CORL Technologies", "scoping", "hipaa", "2025-01-01", "2025-06-30", "P-002");
a3.findings = [];
a3.evidenceRequests = [];

const a4 = audit("AUD-004", "PCI DSS Assessment 2024", "Coalfire", "remediation", "pci_dss", "2024-06-01", "2024-12-31", "P-001");
a4.findings = [
  { id: "FND-007", auditId: "AUD-004", controlId: "CTL-04063", title: "CDE Scoping Documentation Incomplete", description: "CDE boundary documentation requires additional detail to satisfy QSA requirements.", severity: "medium", status: "remediated", dueDate: "2024-11-30" },
  { id: "FND-008", auditId: "AUD-004", controlId: "CTL-04074", title: "PAN in Application Logs", description: "Partial PAN data found in application debug logs. Masking needs to be extended.", severity: "high", status: "remediated", dueDate: "2024-10-31" },
];
a4.evidenceRequests = [
  { id: "ER-011", auditId: "AUD-004", title: "Tokenization Evidence", description: "Evidence showing payment tokenization implementation.", requestedById: "P-001", assignedToId: "P-004", status: "accepted", dueDate: "2024-09-30", controlIds: ["CTL-04063"] },
  { id: "ER-012", auditId: "AUD-004", title: "Log Sampling - No PAN", description: "Log samples demonstrating PAN is masked in all log types.", requestedById: "P-001", assignedToId: "P-009", status: "accepted", dueDate: "2024-11-01", controlIds: ["CTL-04074"] },
];

const a5 = audit("AUD-005", "SOC 2 Type II Audit 2023", "Johanson Group", "issued", "soc2", "2023-10-01", "2024-01-31", "P-001");
a5.findings = [
  { id: "FND-009", auditId: "AUD-005", controlId: "CTL-04024", title: "Software Dependency Management Gap", description: "No formal process for tracking and remediating third-party dependency vulnerabilities.", severity: "medium", status: "remediated", dueDate: "2024-04-30" },
];
a5.evidenceRequests = [];

const a6 = audit("AUD-006", "GDPR Privacy Audit 2023", "TÜV Rheinland", "closed", "gdpr", "2023-04-01", "2023-09-30", "P-008");
a6.findings = [
  { id: "FND-010", auditId: "AUD-006", controlId: "CTL-04015", title: "Privacy Notice Incomplete", description: "Website privacy notice did not include all required Article 13 disclosures.", severity: "medium", status: "remediated", dueDate: "2023-08-31" },
  { id: "FND-011", auditId: "AUD-006", controlId: "CTL-04016", title: "ROPA Not Maintained", description: "Record of processing activities was last updated over 12 months ago.", severity: "high", status: "remediated", dueDate: "2023-07-31" },
];
a6.evidenceRequests = [];

export const AUDITS: Audit[] = [a1, a2, a3, a4, a5, a6];
