/* file: src/data/people.ts */

import type { Person } from '../types/index.ts';

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash + name.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

const peopleData: { name: string; email: string; role: string; department: string }[] = [
  { name: 'Elena Voss', email: 'elena.voss@helixgrc.com', role: 'Head of Security', department: 'Security' },
  { name: 'Marcus Chen', email: 'marcus.chen@helixgrc.com', role: 'GRC Analyst', department: 'Compliance' },
  { name: 'Sarah Okonkwo', email: 'sarah.okonkwo@helixgrc.com', role: 'Staff SRE', department: 'Engineering' },
  { name: 'James Rodriguez', email: 'james.rodriguez@helixgrc.com', role: 'Engineering Manager', department: 'Engineering' },
  { name: 'Priya Sharma', email: 'priya.sharma@helixgrc.com', role: 'IT Operations Lead', department: 'IT' },
  { name: 'David Kim', email: 'david.kim@helixgrc.com', role: 'Legal Counsel', department: 'Legal' },
  { name: 'Anna Johansson', email: 'anna.johansson@helixgrc.com', role: 'Internal Auditor', department: 'Audit' },
  { name: 'Tomás Silva', email: 'tomas.silva@helixgrc.com', role: 'Security Engineer', department: 'Security' },
  { name: 'Wei Zhang', email: 'wei.zhang@helixgrc.com', role: 'Compliance Manager', department: 'Compliance' },
  { name: 'Fatima Al-Rashid', email: 'fatima.al-rashid@helixgrc.com', role: 'VP Engineering', department: 'Engineering' },
  { name: 'Oliver Hansen', email: 'oliver.hansen@helixgrc.com', role: 'Data Protection Officer', department: 'Legal' },
  { name: 'Miyuki Tanaka', email: 'miyuki.tanaka@helixgrc.com', role: 'Security Analyst', department: 'Security' },
  { name: 'Carlos Mendes', email: 'carlos.mendes@helixgrc.com', role: 'DevOps Lead', department: 'Engineering' },
  { name: 'Aisha Patel', email: 'aisha.patel@helixgrc.com', role: 'GRC Coordinator', department: 'Compliance' },
  { name: "Liam O'Brien", email: 'liam.obrien@helixgrc.com', role: 'CTO', department: 'Executive' },
];

export const people: Person[] = peopleData.map((p, i) => ({
  id: `P-${String(i + 1).padStart(3, '0')}`,
  name: p.name,
  email: p.email,
  role: p.role,
  department: p.department,
  isCurrentUser: i === 0,
  createdAt: new Date(Date.now() - Math.random() * 365 * 86400000).toISOString(),
  updatedAt: new Date().toISOString(),
  activity: [],
}));

export function getPersonName(id: string): string {
  return people.find((p) => p.id === id)?.name ?? 'Unknown';
}

export function getPersonAvatarColor(id: string): string {
  const name = getPersonName(id);
  const colors = ['#4f46e5', '#7c3aed', '#2563eb', '#0891b2', '#059669', '#65a30d', '#ca8a04', '#ea580c', '#dc2626', '#db2777', '#9333ea', '#0d9488'];
  return colors[hashName(name) % colors.length] ?? '#4f46e5';
}