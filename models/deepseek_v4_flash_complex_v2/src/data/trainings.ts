/* file: src/data/trainings.ts */

import type { Training, TrainingAssignment } from '../types/index.ts';
import { people } from './people.ts';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(44);

const trainingData: { title: string; description: string }[] = [
  { title: 'Security Awareness Training', description: 'Annual security awareness training covering phishing, password hygiene, and data protection.' },
  { title: 'Phishing Simulation & Training', description: 'Quarterly phishing simulation with follow-up training for at-risk users.' },
  { title: 'HIPAA Privacy & Security', description: 'Training on HIPAA Privacy Rule and Security Rule requirements for handling e-PHI.' },
  { title: 'GDPR Basics for Engineers', description: 'Data protection principles and engineering implications of GDPR.' },
  { title: 'Secure Coding Practices', description: 'OWASP Top 10, input validation, authentication, and session management.' },
  { title: 'Incident Response Training', description: 'Tabletop exercises and procedures for identifying and responding to incidents.' },
  { title: 'Data Classification & Handling', description: 'How to classify, label, and handle data according to company policy.' },
  { title: 'Vendor Security Assessment', description: 'Training on vendor risk assessment methodology and questionnaire review.' },
  { title: 'SOC 2 Familiarization', description: 'Overview of SOC 2 trust services criteria and what they mean for daily work.' },
  { title: 'Physical Security Awareness', description: 'Badge protocols, visitor management, and clean desk policy training.' },
];

export const trainings: Training[] = trainingData.map((td) => {
  const assignments: TrainingAssignment[] = people.map((p) => {
    const isCompleted = rand() > 0.3;
    return {
      personId: p.id,
      completed: isCompleted,
      ...(isCompleted ? {
        completedAt: new Date(Date.now() - rand() * 90 * 86400000).toISOString(),
        score: Math.floor(rand() * 40) + 60,
      } : {}),
    };
  });
  const total = assignments.length;
  const completed = assignments.filter((a) => a.completed).length;
  return {
    id: `TRN-${String(Math.floor(rand() * 900) + 100)}`,
    title: td.title,
    description: td.description,
    assignments,
    completionRate: Math.round((completed / total) * 100),
    createdAt: new Date(Date.now() - rand() * 365 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    activity: [],
  };
});