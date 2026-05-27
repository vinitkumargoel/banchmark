import type { Training } from "../types";

const trainingNames = [
  { name: "Annual Security Awareness Training", category: "Security", assignedCount: 15 },
  { name: "Phishing Simulation and Defense", category: "Security", assignedCount: 15 },
  { name: "HIPAA Compliance Fundamentals", category: "Compliance", assignedCount: 8 },
  { name: "GDPR Basics for All Staff", category: "Compliance", assignedCount: 15 },
  { name: "Secure Coding Practices", category: "Engineering", assignedCount: 7 },
  { name: "Incident Reporting Procedures", category: "Operations", assignedCount: 15 },
  { name: "Data Classification and Handling", category: "Compliance", assignedCount: 12 },
  { name: "Social Engineering Awareness", category: "Security", assignedCount: 15 },
  { name: "Access Control Best Practices", category: "Security", assignedCount: 10 },
  { name: "Cloud Security Fundamentals", category: "Engineering", assignedCount: 8 },
];

const allPeopleIds = Array.from({ length: 15 }, (_, i) => `p${String(i + 1).padStart(2, "0")}`);

export function createTrainings(): Training[] {
  return trainingNames.map((t, i) => {
    const seed = i * 7 + 2;
    const assignedPeople = allPeopleIds.slice(0, t.assignedCount);
    const completionRate = ((seed * 17) % 60) + 30; // 30-90%
    const completedCount = Math.floor((completionRate / 100) * assignedPeople.length);

    const completions = assignedPeople.map((pId, j) => ({
      personId: pId,
      completedAt: j < completedCount
        ? new Date(Date.now() - ((seed + j * 3) % 60) * 86400000).toISOString()
        : null,
      score: j < completedCount ? ((seed + j * 5) % 30) + 70 : null,
    }));

    const createdAt = new Date(Date.now() - ((seed % 180) + 30) * 86400000).toISOString();
    const dueDate = new Date(Date.now() + ((seed % 90) + 15) * 86400000).toISOString();

    return {
      id: `TRN-${String(i + 1).padStart(5, "0")}`,
      name: t.name,
      description: `Mandatory training covering ${t.name.toLowerCase()} requirements and best practices.`,
      category: t.category,
      assignedPeople,
      completions,
      dueDate,
      createdAt,
      updatedAt: createdAt,
      activity: [],
    };
  });
}
