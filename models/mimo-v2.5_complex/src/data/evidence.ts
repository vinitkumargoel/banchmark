import type { Evidence, EvidenceStatus, EvidenceType } from '../types';
import { controls } from './controls';

function makeEvidence(): Evidence[] {
  const types: EvidenceType[] = ['screenshot', 'config_export', 'policy_doc', 'log_sample', 'attestation', 'report', 'ticket'];
  const statuses: EvidenceStatus[] = ['current', 'current', 'current', 'expiring_soon', 'expired', 'missing'];
  const sources = ['Automated scan', 'Manual upload', 'API integration', 'Policy repository', 'Ticket system', 'SIEM export'];
  const ownerIds = ['p1', 'p2', 'p3', 'p5', 'p8', 'p9'];

  const evidenceNames = [
    'MFA Configuration Screenshot', 'Firewall Rules Export', 'Access Review Report',
    'Vulnerability Scan Results', 'Penetration Test Report', 'SOC 2 Evidence Package',
    'ISO 27001 Certification', 'Incident Response Plan v3', 'Security Policy Document',
    'Employee Training Records', 'Vendor Assessment - AWS', 'Data Processing Agreement',
    'Encryption Key Inventory', 'Backup Recovery Test Log', 'Change Management Log',
    'Privileged Access Audit', 'Network Architecture Diagram', 'Business Continuity Plan',
    'Disaster Recovery Test Results', 'Acceptable Use Policy Signed', 'Risk Assessment 2025',
    'Third-party Audit Report', 'Compliance Dashboard Export', 'Security Awareness Training Completion',
    'Endpoint Protection Status', 'SIEM Configuration Backup', 'Access Control Matrix',
    'Data Classification Labels', 'SSL Certificate Inventory', 'API Security Scan Results',
    'Container Image Scan Results', 'Cloud Security Posture Report', 'Incident Timeline Export',
    'Vendor Questionnaire - Datadog', 'Vendor Questionnaire - Snowflake',
    'Evidence of MFA Enrollment', 'Quarterly Access Review Q1', 'Quarterly Access Review Q2',
    'SOC 2 Type II Audit Report', 'HIPAA Risk Analysis Document', 'GDPR DPIA Document',
    'PCI-DSS SAQ Completed', 'Data Retention Policy Signed', 'Encryption at Rest Verification',
    'Physical Security Audit Log', 'Visitor Access Log', 'Badge Access Report',
    'Server Configuration Baseline', 'Database Access Audit Trail', 'Web Application WAF Rules',
    'DDoS Protection Config', 'Incident Response Drill Results', 'Business Impact Analysis',
    'Vendor SLA Agreements', 'Contract Security Clauses', 'Data Processing Impact Assessment',
    'Security Metrics Dashboard', 'KPI Report for Board', 'Quarterly Risk Summary',
    'Monthly Vulnerability Trends', 'Weekly Security Digest', 'Annual Security Report',
    'Employee Offboarding Checklist', 'New Hire Security Onboarding', 'Security Exception Requests',
    'Change Advisory Board Minutes', 'Security Steering Committee Notes', 'Executive Security Briefing',
    'Cloud Infrastructure Audit', 'Container Orchestration Security', 'CI/CD Pipeline Security Scan',
    'Source Code Repository Access Log', 'Dependency Vulnerability Report', 'License Compliance Audit',
    'Third-party Security Assessment', 'Red Team Exercise Report', 'Blue Team Metrics',
    'SOC Analyst On-call Schedule', 'Security Incident Statistics', 'Mean Time to Detect Report',
    'Mean Time to Respond Report', 'Phishing Simulation Results', 'Security Culture Survey',
    'Board-level Security Report', 'Regulatory Compliance Checklist', 'Certification Renewal Tracker',
    'Audit Finding Remediation Plan', 'Corrective Action Tracker', 'Non-conformance Register',
    'Risk Treatment Plan', 'Risk Acceptance Form', 'Exception Request Form',
    'Data Breach Notification Template', 'Vendor Data Processing Addendum', 'Cross-border Transfer Assessment',
    'Privacy Policy Changes Log', 'Cookie Consent Implementation', 'Consent Management Records',
  ];

  const evidence: Evidence[] = [];

  for (let i = 0; i < evidenceNames.length; i++) {
    const type = types[i % types.length]!;
    const status = statuses[i % statuses.length]!;
    const source = sources[i % sources.length]!;
    const ownerId = ownerIds[i % ownerIds.length]!;
    const lastCollectedDaysAgo = Math.floor(Math.random() * 30) + 1;
    const nextDueDays = status === 'expired' ? -Math.floor(Math.random() * 10) - 1
      : status === 'expiring_soon' ? Math.floor(Math.random() * 15) + 1
      : Math.floor(Math.random() * 90) + 30;

    const linkedControlCount = Math.floor(Math.random() * 3) + 1;
    const controlIds: string[] = [];
    for (let j = 0; j < linkedControlCount; j++) {
      const ctrl = controls[(i * 3 + j) % controls.length];
      if (ctrl && !controlIds.includes(ctrl.id)) {
        controlIds.push(ctrl.id);
      }
    }

    evidence.push({
      id: `ev-${String(i + 1).padStart(3, '0')}`,
      name: evidenceNames[i]!,
      type,
      status,
      controlIds,
      lastCollected: new Date(Date.now() - lastCollectedDaysAgo * 86400000).toISOString(),
      nextDue: new Date(Date.now() + nextDueDays * 86400000).toISOString(),
      ownerId,
      source,
      activity: [],
      createdAt: new Date(Date.now() - (180 + i) * 86400000).toISOString(),
      updatedAt: new Date(Date.now() - lastCollectedDaysAgo * 86400000).toISOString(),
      createdBy: 'p1',
    });
  }

  return evidence;
}

export const evidence: Evidence[] = makeEvidence();
