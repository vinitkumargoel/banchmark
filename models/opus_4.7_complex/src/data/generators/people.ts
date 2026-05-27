// file: src/data/generators/people.ts
import type { Person } from "@/types/people";

interface PersonSeed {
  name: string;
  title: string;
  role: Person["role"];
  department: string;
}

// 15 people, varied-origin names, real-sounding GRC org roles.
const SEED: PersonSeed[] = [
  { name: "Dana Whitfield", title: "Head of Security", role: "Admin", department: "Security" },
  { name: "Priya Nair", title: "GRC Analyst", role: "Editor", department: "Security" },
  { name: "Marcus Bauer", title: "Staff SRE", role: "Editor", department: "Engineering" },
  { name: "Sofia Marchetti", title: "Compliance Manager", role: "Editor", department: "Security" },
  { name: "Kenji Tanaka", title: "Engineering Manager", role: "Editor", department: "Engineering" },
  { name: "Amara Okafor", title: "IT Operations Lead", role: "Editor", department: "IT" },
  { name: "Lucas Bergström", title: "Senior Security Engineer", role: "Editor", department: "Security" },
  { name: "Hana Kim", title: "Legal Counsel", role: "Editor", department: "Legal" },
  { name: "Diego Fuentes", title: "DevOps Engineer", role: "Editor", department: "Engineering" },
  { name: "Olivia Brennan", title: "People Operations Lead", role: "Editor", department: "People" },
  { name: "Rohan Mehta", title: "Data Protection Officer", role: "Editor", department: "Legal" },
  { name: "Zara Haddad", title: "Internal Auditor", role: "Auditor", department: "Security" },
  { name: "Thomas Müller", title: "Platform Engineer", role: "Editor", department: "Engineering" },
  { name: "Grace Liu", title: "Finance Controller", role: "Viewer", department: "Finance" },
  { name: "Samuel Adeyemi", title: "Security Analyst", role: "Editor", department: "Security" },
];

export function genPeople(): Person[] {
  return SEED.map((s, i) => {
    const id = `p-${String(i + 1).padStart(2, "0")}`;
    const [first = "", last = ""] = s.name.toLowerCase().split(" ");
    return {
      id,
      name: s.name,
      email: `${first}.${last}@helix.demo`,
      title: s.title,
      role: s.role,
      department: s.department,
      ...(i === 0 ? { isCurrentUser: true } : {}),
    };
  });
}
