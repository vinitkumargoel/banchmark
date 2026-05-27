import controls from './controls';
import { createRng, dateNowShift, pickMany } from './seed';
import type { Audit, AuditState, FrameworkKey } from '@/types/domain';

const rng = createRng(66);
const frameworks: FrameworkKey[] = ['soc2', 'iso27001', 'hipaa', 'gdpr', 'pci_dss'];
const states: AuditState[] = ['scoping', 'fieldwork', 'remediation', 'issued', 'closed'];

const stateCounts: Record<AuditState, number> = {
  scoping: 1,
  fieldwork: 2,
  remediation: 1,
  issued: 1,
  closed: 1,
};

const names = [
  'SOC 2 Type II 2026',
  'ISO 27001 Surveillance 2026',
  'HIPAA Compliance 2026',
  'SOC 2 Remediation Review',
  'PCI DSS Interim Audit',
  'GDPR Scope Assessment',
];

function makeFindings(controlIds: string[]) {
  const count = 3 + Math.floor(rng() * 8);
  return Array.from({ length: count }, (_, idx) => ({
    id: `F-${String(idx + 1).padStart(3, '0')}`,
    severity: ['critical', 'high', 'medium', 'low'][Math.floor(rng() * 4)] as 'critical' | 'high' | 'medium' | 'low',
    controlId: controlIds[Math.floor(rng() * controlIds.length)]!,
    response: 'Corrective action planned; owner assigned and due date set.',
    remediationDue: dateNowShift(15 + idx * 14),
    status: ['open', 'in_review', 'resolved'][Math.floor(rng() * 3)] as 'open' | 'in_review' | 'resolved',
  }));
}

const audits: Audit[] = names.map((name, idx) => {
  const state = states.find((item, stateIdx) =>
    item === (idx === 0
      ? 'closed'
      : idx === 1
        ? 'fieldwork'
        : idx === 2
          ? 'scoping'
          : idx === 3
            ? 'remediation'
            : idx === 4
              ? 'issued'
              : 'closed'),
  ) ?? 'closed';
  const controlIds = pickMany(controls.map((control) => control.id), 14, rng);
  const findings = makeFindings(controlIds);
  const statesOrder: Audit['milestones'] = [
    { name: 'Scoping', date: dateNowShift(-40), done: true },
    { name: 'Fieldwork', date: dateNowShift(-25), done: state !== 'scoping' },
    { name: 'Remediation', date: dateNowShift(-2), done: ['issued', 'closed'].includes(state) },
    { name: 'Issued', date: dateNowShift(12), done: ['issued', 'closed'].includes(state) },
    { name: 'Closed', date: dateNowShift(28), done: state === 'closed' },
  ];
  const evidenceRequests = Array.from({ length: 12 }, (_, reqIdx) => ({
    id: `AR-${idx + 1}-${reqIdx + 1}`,
    controlId: controlIds[reqIdx % controlIds.length]!,
    type:
      ['Requested', 'Provided', 'Accepted', 'Rejected'][
        Math.floor(rng() * 4)
      ] as Audit['evidenceRequests'][number]['type'],
  }));
  return {
    id: `audit-${idx + 1}`,
    name,
    framework: frameworks[idx % frameworks.length]!,
    state,
    leadAuditor: ['Astra Compliance', 'Northstar Assurance', 'VeriTrust Partners', 'Delta Audit LLC', 'Northstar Assurance', 'Aegis Auditors'][idx]!,
    internalOwnerId: `person-${String(((idx + 3) % 15) + 1).padStart(2, '0')}`,
    scopeWindow: {
      start: dateNowShift(-85 + idx * 2),
      end: dateNowShift(-20 + idx * 2),
    },
    findings,
    evidenceRequests,
    milestones: statesOrder,
    findingStats: {
      openFindings: findings.filter((finding) => finding.status !== 'resolved').length,
      evidenceCompletionPercent: Math.round((0.35 + rng() * 0.65) * 100),
    },
    createdAt: dateNowShift(-120 + idx),
    updatedAt: dateNowShift(-35 + idx),
    createdBy: `person-${String(idx + 1).padStart(2, '0')}`,
    activity: [],
  } as Audit;
});

export default audits;
