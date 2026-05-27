import type { Audit, AuditState, AuditFinding, EvidenceRequest } from '../types';
import { controls } from './controls';

interface AuditDef {
  name: string;
  framework: 'soc2' | 'iso27001' | 'hipaa' | 'gdpr' | 'pci_dss';
  state: AuditState;
  leadAuditor: string;
  ownerId: string;
  scopeStartDaysAgo: number;
  scopeEndDaysFromNow: number;
  openFindings: number;
  evidenceRequestCompletion: number;
  nextMilestone: string;
  nextMilestoneDaysFromNow: number;
  findingsDef: Array<{ severity: 'sev1' | 'sev2' | 'sev3' | 'sev4'; ctrlIdx: number; description: string; response: string; status: 'open' | 'remediated' | 'accepted' }>;
  evidenceRequestsDef: Array<{ ctrlIdx: number; evidenceName: string; status: 'requested' | 'provided' | 'accepted' | 'rejected' }>;
}

const auditDefs: AuditDef[] = [
  {
    name: 'SOC 2 Type II Audit 2026',
    framework: 'soc2',
    state: 'fieldwork',
    leadAuditor: 'Jennifer Walsh — Deloitte',
    ownerId: 'p1',
    scopeStartDaysAgo: 60,
    scopeEndDaysFromNow: 30,
    openFindings: 4,
    evidenceRequestCompletion: 72,
    nextMilestone: 'Evidence collection deadline',
    nextMilestoneDaysFromNow: 14,
    findingsDef: [
      { severity: 'sev2', ctrlIdx: 15, description: 'MFA not enforced for all administrative access', response: 'Implementing MFA for all admin accounts', status: 'open' },
      { severity: 'sev3', ctrlIdx: 19, description: 'Network segmentation documentation incomplete', response: 'Updating network architecture documentation', status: 'open' },
      { severity: 'sev4', ctrlIdx: 22, description: 'Change management log entries missing approval', response: 'Updating change management workflow', status: 'open' },
      { severity: 'sev4', ctrlIdx: 10, description: 'Audit log retention period below 12 months', response: 'Extending log retention to 12 months', status: 'remediated' },
    ],
    evidenceRequestsDef: [
      { ctrlIdx: 14, evidenceName: 'Access control configuration screenshot', status: 'accepted' },
      { ctrlIdx: 15, evidenceName: 'MFA enrollment report', status: 'provided' },
      { ctrlIdx: 17, evidenceName: 'Q1 access review results', status: 'accepted' },
      { ctrlIdx: 19, evidenceName: 'Firewall rules export', status: 'requested' },
      { ctrlIdx: 20, evidenceName: 'Vulnerability scan report', status: 'accepted' },
      { ctrlIdx: 21, evidenceName: 'Incident response plan', status: 'accepted' },
      { ctrlIdx: 22, evidenceName: 'Change management log', status: 'provided' },
      { ctrlIdx: 24, evidenceName: 'EDR deployment status', status: 'requested' },
      { ctrlIdx: 25, evidenceName: 'SDLC security testing results', status: 'requested' },
    ],
  },
  {
    name: 'ISO 27001 Surveillance Audit',
    framework: 'iso27001',
    state: 'fieldwork',
    leadAuditor: 'Michael Torres — PwC',
    ownerId: 'p7',
    scopeStartDaysAgo: 30,
    scopeEndDaysFromNow: 45,
    openFindings: 2,
    evidenceRequestCompletion: 65,
    nextMilestone: 'On-site assessment',
    nextMilestoneDaysFromNow: 21,
    findingsDef: [
      { severity: 'sev3', ctrlIdx: 28, description: 'ISMS scope document needs update for new services', response: 'Updating ISMS scope', status: 'open' },
      { severity: 'sev4', ctrlIdx: 32, description: 'Asset inventory not updated in last quarter', response: 'Running automated asset discovery', status: 'open' },
    ],
    evidenceRequestsDef: [
      { ctrlIdx: 28, evidenceName: 'ISMS scope document', status: 'provided' },
      { ctrlIdx: 29, evidenceName: 'Security roles matrix', status: 'accepted' },
      { ctrlIdx: 31, evidenceName: 'Background check records', status: 'requested' },
      { ctrlIdx: 33, evidenceName: 'Asset inventory export', status: 'requested' },
      { ctrlIdx: 35, evidenceName: 'Encryption configuration audit', status: 'accepted' },
    ],
  },
  {
    name: 'HIPAA Compliance Assessment 2026',
    framework: 'hipaa',
    state: 'scoping',
    leadAuditor: 'Pending assignment',
    ownerId: 'p6',
    scopeStartDaysAgo: -30,
    scopeEndDaysFromNow: 120,
    openFindings: 0,
    evidenceRequestCompletion: 0,
    nextMilestone: 'Scope finalization',
    nextMilestoneDaysFromNow: 30,
    findingsDef: [],
    evidenceRequestsDef: [],
  },
  {
    name: 'SOC 2 Remediation Review',
    framework: 'soc2',
    state: 'remediation',
    leadAuditor: 'Jennifer Walsh — Deloitte',
    ownerId: 'p1',
    scopeStartDaysAgo: 90,
    scopeEndDaysFromNow: 15,
    openFindings: 1,
    evidenceRequestCompletion: 88,
    nextMilestone: 'Remediation evidence submission',
    nextMilestoneDaysFromNow: 10,
    findingsDef: [
      { severity: 'sev2', ctrlIdx: 16, description: 'User provisioning workflow lacks documented approval steps', response: 'Implementing approval workflow in identity provider', status: 'open' },
    ],
    evidenceRequestsDef: [
      { ctrlIdx: 16, evidenceName: 'Updated provisioning workflow documentation', status: 'provided' },
      { ctrlIdx: 17, evidenceName: 'Access review remediation evidence', status: 'accepted' },
    ],
  },
  {
    name: 'PCI-DSS Annual Assessment',
    framework: 'pci_dss',
    state: 'issued',
    leadAuditor: 'Robert Chang — KPMG',
    ownerId: 'p1',
    scopeStartDaysAgo: 120,
    scopeEndDaysFromNow: -30,
    openFindings: 0,
    evidenceRequestCompletion: 100,
    nextMilestone: 'Report issued',
    nextMilestoneDaysFromNow: -30,
    findingsDef: [],
    evidenceRequestsDef: [],
  },
  {
    name: 'GDPR Data Protection Audit 2025',
    framework: 'gdpr',
    state: 'closed',
    leadAuditor: 'Elena Vasquez — EY',
    ownerId: 'p11',
    scopeStartDaysAgo: 200,
    scopeEndDaysFromNow: -120,
    openFindings: 0,
    evidenceRequestCompletion: 100,
    nextMilestone: 'Closed',
    nextMilestoneDaysFromNow: -120,
    findingsDef: [],
    evidenceRequestsDef: [],
  },
];

export const audits: Audit[] = auditDefs.map((def, i) => {
  const findings: AuditFinding[] = def.findingsDef.map((f, fi) => ({
    id: `finding-${i}-${fi}`,
    severity: f.severity,
    controlId: controls[f.ctrlIdx % controls.length]!.id,
    description: f.description,
    response: f.response,
    remediationDue: new Date(Date.now() + (14 + fi * 7) * 86400000).toISOString(),
    status: f.status,
  }));

  const evidenceRequests: EvidenceRequest[] = def.evidenceRequestsDef.map((er, eri) => ({
    id: `er-${i}-${eri}`,
    auditId: `audit-${String(i + 1).padStart(2, '0')}`,
    controlId: controls[er.ctrlIdx % controls.length]!.id,
    evidenceName: er.evidenceName,
    status: er.status,
    requestedAt: new Date(Date.now() - (60 - eri * 5) * 86400000).toISOString(),
    ...(er.status !== 'requested' ? { providedAt: new Date(Date.now() - (30 - eri * 3) * 86400000).toISOString() } : {}),
  }));

  return {
    id: `audit-${String(i + 1).padStart(2, '0')}`,
    name: def.name,
    framework: def.framework,
    state: def.state,
    leadAuditor: def.leadAuditor,
    ownerId: def.ownerId,
    scopeStart: new Date(Date.now() - def.scopeStartDaysAgo * 86400000).toISOString(),
    scopeEnd: new Date(Date.now() + def.scopeEndDaysFromNow * 86400000).toISOString(),
    openFindings: def.openFindings,
    evidenceRequestCompletion: def.evidenceRequestCompletion,
    nextMilestone: def.nextMilestone,
    nextMilestoneDate: new Date(Date.now() + def.nextMilestoneDaysFromNow * 86400000).toISOString(),
    findings,
    evidenceRequests,
    activity: [],
    createdAt: new Date(Date.now() - (def.scopeStartDaysAgo + 30) * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    createdBy: 'p1',
  };
});
