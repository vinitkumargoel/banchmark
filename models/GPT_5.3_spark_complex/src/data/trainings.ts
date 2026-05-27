import { createRng, dateNowShift } from './seed';
import type { Training } from '@/types/domain';

const rng = createRng(44);

const titles = [
  'Security awareness',
  'Phishing',
  'HIPAA basics',
  'GDPR basics',
  'Secure coding',
  'Incident reporting',
  'Cloud security',
  'Access management',
  'Vendor security',
  'Data classification',
];

const trainings: Training[] = titles.map((name, idx) => {
  const assignees = Array.from({ length: 15 }, (_, personIdx) => ({
    personId: `person-${String(personIdx + 1).padStart(2, '0')}`,
    completed: rng() > 0.45,
    completedAt: rng() > 0.45 ? dateNowShift(-Math.floor(rng() * 40)) : null,
  }));
  return {
    id: `training-${idx + 1}`,
    name,
    dueDate: dateNowShift(20 + idx * 7),
    completionRate: Math.round((assignees.filter((entry) => entry.completed).length / assignees.length) * 100),
    assignees,
    createdAt: dateNowShift(-(365 - idx)),
    updatedAt: dateNowShift(-(15 - idx)),
    createdBy: 'person-02',
    activity: [],
  } as Training;
});

export default trainings;
