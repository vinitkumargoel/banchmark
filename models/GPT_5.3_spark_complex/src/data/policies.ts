import { createRng, dateNowShift } from './seed';
import type { Policy, PolicyState } from '@/types/domain';

const rng = createRng(32);
const states: PolicyState[] = ['draft', 'in_review', 'approved', 'published', 'retired'];
const titles = [
  'Information Security Policy',
  'Acceptable Use',
  'Access Control',
  'Incident Response',
  'Vendor Management',
  'Data Retention',
  'BYOD',
  'Encryption',
  'Vulnerability Management',
  'Business Continuity',
  'Change Management',
  'Threat Intelligence',
  'Password Policy',
  'Cloud Security',
  'Remote Work',
  'Privileged Access',
  'Secure Development',
  'Third-Party Risk',
  'Disaster Recovery',
];

function versionContent(base: string, version: number): string {
  return [
    `## ${base}`,
    '',
    `Version ${version} sets guardrail requirements.`,
    '',
    '- Controls: authentication, logging, and evidence standards.',
    '- Owner: Governance Office.',
    '- Scope: all production and staging environments.',
  ].join('\n');
}

const policies: Policy[] = titles.map((title, idx) => {
  const versionCount = 2 + Math.floor(rng() * 3);
  const versions = Array.from({ length: versionCount }, (_, vIdx) => ({
    id: `policy-${title.toLowerCase().replace(/\W+/g, '-')}-${vIdx + 1}`,
    version: `v${vIdx + 1}.0`,
    createdAt: dateNowShift(-(vIdx + 1) * 25 - idx),
    content: versionContent(title, vIdx + 1),
    createdBy: `person-${String(((idx + vIdx) % 15) + 1).padStart(2, '0')}`,
  }));
  return {
    id: `policy-${title.toLowerCase().replace(/\W+/g, '-')}`,
    title,
    category: ['Governance', 'People', 'Technical', 'Legal', 'Operations'][idx % 5],
    state: states[idx % states.length],
    versions,
    approvers: [
      {
        personId: 'person-01',
        approved: idx % 3 !== 0,
      },
      {
        personId: 'person-05',
        approved: idx % 2 === 0,
      },
    ],
    createdAt: dateNowShift(-(150 - idx)),
    updatedAt: dateNowShift(-(idx % 30)),
    createdBy: 'person-01',
    activity: [],
  } as Policy;
});

export default policies;
