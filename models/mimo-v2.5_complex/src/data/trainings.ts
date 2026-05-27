import type { Training } from '../types';
import { people } from './people';

interface TrainingDef {
  name: string;
  description: string;
  completionRate: number;
}

const trainingDefs: TrainingDef[] = [
  { name: 'Annual Security Awareness Training', description: 'Comprehensive security awareness covering phishing, social engineering, data handling, and incident reporting.', completionRate: 87 },
  { name: 'Phishing Simulation & Response', description: 'Interactive phishing simulation with immediate feedback and remedial training.', completionRate: 72 },
  { name: 'HIPAA Security Training', description: 'Required training on HIPAA Security Rule requirements for personnel handling PHI.', completionRate: 65 },
  { name: 'GDPR Fundamentals', description: 'Training on GDPR principles, data subject rights, and organizational obligations.', completionRate: 58 },
  { name: 'Secure Coding Practices', description: 'OWASP Top 10, secure coding guidelines, and code review best practices for developers.', completionRate: 80 },
  { name: 'Incident Response Procedures', description: 'Training on incident detection, escalation, containment, and reporting procedures.', completionRate: 90 },
  { name: 'Cloud Security Fundamentals', description: 'AWS/GCP security best practices, IAM, encryption, and cloud-native security controls.', completionRate: 75 },
  { name: 'Data Classification & Handling', description: 'Procedures for classifying, handling, storing, and disposing of sensitive data.', completionRate: 68 },
  { name: 'Third-Party Risk Awareness', description: 'Understanding vendor risk management, due diligence, and ongoing monitoring requirements.', completionRate: 55 },
  { name: 'Incident Reporting for All Staff', description: 'How to recognize and report security incidents, with real-world examples.', completionRate: 82 },
];

export const trainings: Training[] = trainingDefs.map((def, i) => {
  const assignments = people.map((person) => {
    const rand = Math.random() * 100;
    const status = rand < def.completionRate ? 'completed' : rand < def.completionRate + 10 ? 'in_progress' : 'not_started';
    return {
      personId: person.id,
      status: status as 'completed' | 'in_progress' | 'not_started',
      ...(status === 'completed' ? { completedAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 86400000).toISOString() } : {}),
    };
  });

  const completedCount = assignments.filter((a) => a.status === 'completed').length;
  const actualRate = Math.round((completedCount / people.length) * 100);

  return {
    id: `training-${String(i + 1).padStart(2, '0')}`,
    name: def.name,
    description: def.description,
    assignments,
    completionRate: actualRate,
    activity: [],
    createdAt: new Date(Date.now() - (180 + i * 15) * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - (5 + i * 2) * 86400000).toISOString(),
    createdBy: 'p1',
  };
});
