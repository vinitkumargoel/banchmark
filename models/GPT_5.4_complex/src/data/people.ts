import { buildActivity, buildBase, makeId } from "@/data/shared";
import type { Person } from "@/types/domain";

const peopleSeed = [
  ["Rhea Patel", "Head of Security", "Security"],
  ["Noah Kim", "GRC Analyst", "Security"],
  ["Amira Hassan", "Staff SRE", "Engineering"],
  ["Mateo Silva", "Engineering Manager", "Engineering"],
  ["Jules Bernard", "IT Operations Lead", "IT"],
  ["Priya Narang", "Legal Counsel", "Legal"],
  ["Elena Popov", "Compliance Manager", "Security"],
  ["Haruto Sato", "Identity Engineer", "Engineering"],
  ["Lina Alvarez", "Security Program Manager", "Security"],
  ["Victor Madsen", "Internal Auditor", "Finance"],
  ["Fatima Bello", "Data Protection Officer", "Legal"],
  ["Owen Brooks", "Platform Engineer", "Engineering"],
  ["Sana Qureshi", "Vendor Risk Analyst", "Security"],
  ["Leo Martins", "People Operations Lead", "People"],
  ["Asha Menon", "Product Security Engineer", "Security"],
] as const;

export function buildPeople() {
  return peopleSeed.map<Person>(([name, role, department], index) =>
    buildBase(
      {
        id: makeId("per", index + 1),
        kind: "person",
        name,
        role,
        department,
        email: `${name.toLowerCase().replace(/ /g, ".")}@helix-demo.com`,
        ...(index === 0 ? { isCurrentUser: true } : {}),
      },
      makeId("per", 1),
      [buildActivity(makeId("per", index + 1), "person", makeId("per", 1), "Joined workspace", -150, index + 1)],
      -180 + index * 2,
    ),
  );
}
