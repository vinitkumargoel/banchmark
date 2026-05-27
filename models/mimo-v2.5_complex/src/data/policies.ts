import type { Policy, PolicyState } from '../types';

interface PolicyDef {
  name: string;
  category: string;
  state: PolicyState;
  ownerId: string;
  versions: number;
}

const policyDefs: PolicyDef[] = [
  { name: 'Information Security Policy', category: 'Security', state: 'published', ownerId: 'p1', versions: 3 },
  { name: 'Acceptable Use Policy', category: 'Security', state: 'published', ownerId: 'p1', versions: 2 },
  { name: 'Access Control Policy', category: 'Security', state: 'published', ownerId: 'p1', versions: 4 },
  { name: 'Incident Response Policy', category: 'Security', state: 'published', ownerId: 'p15', versions: 3 },
  { name: 'Vendor Management Policy', category: 'Procurement', state: 'published', ownerId: 'p12', versions: 2 },
  { name: 'Data Retention Policy', category: 'Data', state: 'published', ownerId: 'p11', versions: 3 },
  { name: 'BYOD Policy', category: 'Operations', state: 'in_review', ownerId: 'p5', versions: 2 },
  { name: 'Encryption Policy', category: 'Security', state: 'published', ownerId: 'p1', versions: 2 },
  { name: 'Vulnerability Management Policy', category: 'Security', state: 'published', ownerId: 'p8', versions: 3 },
  { name: 'Change Management Policy', category: 'Operations', state: 'published', ownerId: 'p4', versions: 2 },
  { name: 'Physical Security Policy', category: 'Operations', state: 'published', ownerId: 'p5', versions: 2 },
  { name: 'Data Classification Policy', category: 'Data', state: 'in_review', ownerId: 'p11', versions: 3 },
  { name: 'Remote Work Policy', category: 'Operations', state: 'draft', ownerId: 'p5', versions: 1 },
  { name: 'Cloud Security Policy', category: 'Security', state: 'published', ownerId: 'p13', versions: 2 },
  { name: 'Third-Party Risk Policy', category: 'Procurement', state: 'published', ownerId: 'p12', versions: 2 },
  { name: 'Privacy Policy', category: 'Legal', state: 'published', ownerId: 'p6', versions: 4 },
  { name: 'Employee Handbook Security Section', category: 'HR', state: 'published', ownerId: 'p1', versions: 2 },
  { name: 'Disaster Recovery Policy', category: 'Operations', state: 'published', ownerId: 'p3', versions: 2 },
];

export const policies: Policy[] = policyDefs.map((def, i) => {
  const versionHistory = Array.from({ length: def.versions }, (_, vi) => ({
    id: `pv-${i}-${vi}`,
    version: `${vi + 1}.0`,
    content: `# ${def.name} v${vi + 1}.0\n\nThis is version ${vi + 1} of the ${def.name}.\n\n## Purpose\nEstablish guidelines for ${def.name.toLowerCase().replace(' policy', '')} within the organization.\n\n## Scope\nApplies to all employees and contractors.\n\n## Responsibilities\nSecurity team maintains this policy. All employees must comply.`,
    createdAt: new Date(Date.now() - (def.versions - vi) * 90 * 86400000).toISOString(),
    createdBy: def.ownerId,
    changeNotes: vi === def.versions - 1 ? 'Initial publication' : `Updated to version ${vi + 1}.0`,
  }));

  const approvers = ['p1', 'p6', 'p7'].map((personId) => ({
    personId,
    status: def.state === 'published' ? ('approved' as const) : ('pending' as const),
    ...(def.state === 'published' ? { timestamp: new Date(Date.now() - (def.versions * 60) * 86400000).toISOString() } : {}),
  }));

  return {
    id: `policy-${String(i + 1).padStart(2, '0')}`,
    name: def.name,
    category: def.category,
    state: def.state,
    ownerId: def.ownerId,
    versions: versionHistory,
    approvers,
    activity: [],
    createdAt: new Date(Date.now() - (365 + i * 30) * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - (15 + i * 5) * 86400000).toISOString(),
    createdBy: 'p1',
  };
});
