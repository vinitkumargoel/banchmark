import type { ActivityEvent, Person } from "../types";
import { id, makeDate } from "./seed";

const roster = [
  ["Amina Diallo", "Head of Security", "Security", "amina.diallo@helixdemo.com"],
  ["Rohan Mehta", "GRC Analyst", "Security", "rohan.mehta@helixdemo.com"],
  ["Marta Kowalska", "Staff SRE", "Engineering", "marta.kowalska@helixdemo.com"],
  ["Jun Park", "Engineering Manager", "Engineering", "jun.park@helixdemo.com"],
  ["Sofia Alvarez", "IT Operations Lead", "IT", "sofia.alvarez@helixdemo.com"],
  ["Luca Romano", "Legal Counsel", "Legal", "luca.romano@helixdemo.com"],
  ["Priya Nair", "Compliance Manager", "Security", "priya.nair@helixdemo.com"],
  ["Noah Johnson", "DevOps Engineer", "Engineering", "noah.johnson@helixdemo.com"],
  ["Keiko Tanaka", "Risk Manager", "Security", "keiko.tanaka@helixdemo.com"],
  ["Omar Haddad", "Security Engineer", "Security", "omar.haddad@helixdemo.com"],
  ["Chioma Okafor", "Privacy Counsel", "Legal", "chioma.okafor@helixdemo.com"],
  ["Mateo Silva", "Platform Engineer", "Engineering", "mateo.silva@helixdemo.com"],
  ["Hana Kim", "Audit Program Lead", "Security", "hana.kim@helixdemo.com"],
  ["Elena Petrova", "Vendor Risk Analyst", "Security", "elena.petrova@helixdemo.com"],
  ["David Nguyen", "Security Analyst", "Security", "david.nguyen@helixdemo.com"]
] as const;

export const people: Person[] = roster.map((item, index) => {
  const personId = id("PER", index + 1, 3);
  return {
    id: personId,
    name: item[0],
    role: item[1],
    department: item[2],
    email: item[3],
    createdAt: makeDate(-120 + index),
    updatedAt: makeDate(-30 + index),
    createdBy: "PER-001",
    isCurrentUser: index === 1,
    activity: []
  };
});

export function makePersonActivity(personId: string, action: string, atOffset: number): ActivityEvent {
  return {
    id: `${personId}-ACT-${Math.abs(atOffset)}`,
    entityType: "person",
    entityId: personId,
    actorId: "PER-001",
    action,
    at: makeDate(atOffset)
  };
}
