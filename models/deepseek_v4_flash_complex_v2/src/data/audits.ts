/* file: src/data/audits.ts */

import type { Audit, AuditFinding, IncidentSeverity } from '../types/index.ts';
import { controls } from './controls.ts';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(33);

const severities: IncidentSeverity[] = ['sev1', 'sev2', 'sev3', 'sev4'];
function makeFindings(count: number): AuditFinding[] {
  const findings: AuditFinding[] = [];
  for (let f = 0; f < count; f++) {
    const ctrl = controls[Math.floor(rand() * controls.length)];
    findings.push({
      id: `FND-${String(f + 1).padStart(3, '0')}`,
      severity: severities[Math.floor(rand() * severities.length)]!,
      controlId: ctrl?.id ?? 'CTL-00001',
      description: `Finding related to ${ctrl?.name ?? 'control'} requiring remediation.`,
      response: 'Accepting risk with planned remediation within 30 days.',
      remediationDueDate: new Date(Date.now() + rand() * 60 * 86400000).toISOString(),
      status: ['open', 'addressed', 'closed'][Math.floor(rand() * 3)] as AuditFinding['status'],
    });
  }
  return findings;
}

export const audits: Audit[] = [
  {
    id: 'AUD-001', name: 'SOC 2 Type II 2026', frameworkKey: 'soc2', state: 'fieldwork',
    leadAuditor: 'KPMG LLP', ownerId: 'P-001',
    scopeWindowStart: '2026-01-01T00:00:00.000Z', scopeWindowEnd: '2026-06-30T00:00:00.000Z',
    findings: makeFindings(8), evidenceRequestProgress: 72,
    nextMilestone: 'Fieldwork completion — July 15',
    stateTimestamps: { scoping: '2025-11-01T00:00:00.000Z', fieldwork: '2026-04-01T00:00:00.000Z' },
    createdAt: '2025-11-01T00:00:00.000Z', updatedAt: '2026-05-20T00:00:00.000Z', activity: [],
  },
  {
    id: 'AUD-002', name: 'ISO 27001 Surveillance', frameworkKey: 'iso27001', state: 'fieldwork',
    leadAuditor: 'Deloitte', ownerId: 'P-003',
    scopeWindowStart: '2026-03-01T00:00:00.000Z', scopeWindowEnd: '2026-08-31T00:00:00.000Z',
    findings: makeFindings(5), evidenceRequestProgress: 45,
    nextMilestone: 'Interim evidence review — June 1',
    stateTimestamps: { scoping: '2026-01-15T00:00:00.000Z', fieldwork: '2026-04-15T00:00:00.000Z' },
    createdAt: '2026-01-15T00:00:00.000Z', updatedAt: '2026-05-18T00:00:00.000Z', activity: [],
  },
  {
    id: 'AUD-003', name: 'HIPAA Readiness 2026', frameworkKey: 'hipaa', state: 'scoping',
    leadAuditor: 'Internal', ownerId: 'P-009',
    scopeWindowStart: '2026-06-01T00:00:00.000Z', scopeWindowEnd: '2026-12-31T00:00:00.000Z',
    findings: makeFindings(2), evidenceRequestProgress: 10,
    nextMilestone: 'Scope definition complete — June 15',
    stateTimestamps: { scoping: '2026-05-01T00:00:00.000Z' },
    createdAt: '2026-05-01T00:00:00.000Z', updatedAt: '2026-05-22T00:00:00.000Z', activity: [],
  },
  {
    id: 'AUD-004', name: 'SOC 2 Remediation Follow-up', frameworkKey: 'soc2', state: 'remediation',
    leadAuditor: 'KPMG LLP', ownerId: 'P-001',
    scopeWindowStart: '2025-07-01T00:00:00.000Z', scopeWindowEnd: '2025-12-31T00:00:00.000Z',
    findings: makeFindings(12), evidenceRequestProgress: 88,
    nextMilestone: 'Remediation evidence due — June 30',
    stateTimestamps: { scoping: '2025-06-01T00:00:00.000Z', fieldwork: '2025-08-01T00:00:00.000Z', remediation: '2025-12-01T00:00:00.000Z' },
    createdAt: '2025-06-01T00:00:00.000Z', updatedAt: '2026-05-15T00:00:00.000Z', activity: [],
  },
  {
    id: 'AUD-005', name: 'ISO 27001 Certification 2025', frameworkKey: 'iso27001', state: 'issued',
    leadAuditor: 'Deloitte', ownerId: 'P-003',
    scopeWindowStart: '2025-01-01T00:00:00.000Z', scopeWindowEnd: '2025-09-30T00:00:00.000Z',
    findings: makeFindings(6), evidenceRequestProgress: 100,
    nextMilestone: 'Certification valid until September 2026',
    stateTimestamps: { scoping: '2025-01-15T00:00:00.000Z', fieldwork: '2025-04-01T00:00:00.000Z', remediation: '2025-07-01T00:00:00.000Z', issued: '2025-10-01T00:00:00.000Z' },
    createdAt: '2025-01-15T00:00:00.000Z', updatedAt: '2025-10-01T00:00:00.000Z', activity: [],
  },
  {
    id: 'AUD-006', name: 'SOC 2 Type II 2025', frameworkKey: 'soc2', state: 'closed',
    leadAuditor: 'KPMG LLP', ownerId: 'P-001',
    scopeWindowStart: '2024-07-01T00:00:00.000Z', scopeWindowEnd: '2025-06-30T00:00:00.000Z',
    findings: makeFindings(10), evidenceRequestProgress: 100,
    nextMilestone: 'Closed — Report issued September 2025',
    stateTimestamps: { scoping: '2024-06-01T00:00:00.000Z', fieldwork: '2024-09-01T00:00:00.000Z', remediation: '2025-01-01T00:00:00.000Z', issued: '2025-07-01T00:00:00.000Z', closed: '2025-09-15T00:00:00.000Z' },
    createdAt: '2024-06-01T00:00:00.000Z', updatedAt: '2025-09-15T00:00:00.000Z', activity: [],
  },
];