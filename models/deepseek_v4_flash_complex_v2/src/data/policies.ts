/* file: src/data/policies.ts */

import type { Policy, PolicyVersion, PolicyApprover } from '../types/index.ts';
import { people } from './people.ts';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(22);

const policyData: { title: string; category: string; content: string }[] = [
  { title: 'Information Security Policy', category: 'Security', content: 'This policy establishes the information security program for protecting company and customer data.' },
  { title: 'Acceptable Use Policy', category: 'IT', content: 'Defines acceptable use of company technology resources and data.' },
  { title: 'Access Control Policy', category: 'Security', content: 'Governs access to systems, networks, and data based on business requirements.' },
  { title: 'Incident Response Policy', category: 'Security', content: 'Establishes procedures for detecting, reporting, and responding to security incidents.' },
  { title: 'Vendor Management Policy', category: 'Compliance', content: 'Defines the process for assessing and managing third-party vendor risk.' },
  { title: 'Data Retention Policy', category: 'Compliance', content: 'Specifies how long different types of data are retained and when they are destroyed.' },
  { title: 'Bring Your Own Device Policy', category: 'IT', content: 'Governs the use of personal devices for company business.' },
  { title: 'Encryption Policy', category: 'Security', content: 'Requirements for encryption of data at rest and in transit.' },
  { title: 'Vulnerability Management Policy', category: 'Security', content: 'Process for identifying, classifying, and remediating vulnerabilities.' },
  { title: 'Business Continuity Policy', category: 'Operations', content: 'Framework for maintaining operations during disruptions.' },
  { title: 'Data Classification Policy', category: 'Compliance', content: 'Categories for classifying data based on sensitivity and criticality.' },
  { title: 'Password Policy', category: 'Security', content: 'Requirements for password creation, rotation, and management.' },
  { title: 'Remote Work Policy', category: 'HR', content: 'Guidelines for employees working from remote locations.' },
  { title: 'Change Management Policy', category: 'Engineering', content: 'Process for managing changes to production systems and infrastructure.' },
  { title: 'Code of Conduct', category: 'HR', content: 'Ethical standards and expected behaviors for all employees.' },
  { title: 'Privacy Policy', category: 'Legal', content: 'How the company collects, uses, and protects personal data.' },
  { title: 'Third-Party Risk Policy', category: 'Compliance', content: 'Framework for assessing and monitoring third-party risk.' },
  { title: 'Disaster Recovery Policy', category: 'Operations', content: 'Procedures for recovering critical systems after a disaster.' },
];

function makeVersion(num: number, title: string): PolicyVersion {
  return {
    id: `VER-${title.slice(0, 3).toUpperCase()}-${num}`,
    versionNumber: `v${num}.0`,
    content: `${title} — Version ${num}.0\n\nThis is version ${num}.0 of the ${title.toLowerCase()}.`,
    publishedAt: new Date(Date.now() - (18 - num) * 60 * 86400000).toISOString(),
    publishedBy: people[Math.floor(rand() * people.length)]!.id,
    changeNotes: num === 1 ? 'Initial version.' : `Annual review and updates.`,
  };
}

const categories = ['Security', 'IT', 'Compliance', 'Operations', 'Engineering', 'HR', 'Legal'];

export const policies: Policy[] = policyData.map((pd, i) => {
  const numVersions = Math.floor(rand() * 3) + 2; // 2-4 versions
  const versions: PolicyVersion[] = [];
  for (let v = 1; v <= numVersions; v++) {
    versions.push(makeVersion(v, pd.title));
  }
  return {
    id: `POL-${String(i + 1).padStart(3, '0')}`,
    title: pd.title,
    category: pd.category || categories[Math.floor(rand() * categories.length)]!,
    state: ['draft', 'in_review', 'approved', 'published', 'retired'][Math.floor(rand() * 5)] as Policy['state'],
    ownerId: people[Math.floor(rand() * people.length)]!.id,
    versions,
    currentVersionId: versions[versions.length - 1]!.id,
    approvers: people.slice(0, 3).map((p) => ({
      personId: p.id,
      status: ['pending', 'approved', 'rejected'][Math.floor(rand() * 3)] as PolicyApprover['status'],
    })),
    createdAt: versions[0]?.publishedAt ?? new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    activity: [],
  };
});

