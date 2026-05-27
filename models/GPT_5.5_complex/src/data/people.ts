import type { Person } from "../types/domain";
import { baseEntity, id } from "./helpers";

const people = [
  ["Aisha Raman", "Head of Security", "Security", "aisha@helixdemo.com", true],
  ["Mateo Alvarez", "GRC Analyst", "Security", "mateo@helixdemo.com", false],
  ["Grace Park", "Internal Auditor", "Compliance", "grace@helixdemo.com", false],
  ["Noah Okafor", "Staff SRE", "Infrastructure", "noah@helixdemo.com", false],
  ["Leila Haddad", "Legal Counsel", "Legal", "leila@helixdemo.com", false],
  ["Jonas Weber", "Engineering Manager", "Engineering", "jonas@helixdemo.com", false],
  ["Priya Shah", "IT Operations Lead", "IT", "priya@helixdemo.com", false],
  ["Mina Chen", "Privacy Program Manager", "Privacy", "mina@helixdemo.com", false],
  ["Ethan Brooks", "Product Security Lead", "Security", "ethan@helixdemo.com", false],
  ["Nadia Petrova", "People Operations", "People", "nadia@helixdemo.com", false],
  ["Samuel Kim", "Finance Controller", "Finance", "samuel@helixdemo.com", false],
  ["Iris Mensah", "Cloud Security Engineer", "Infrastructure", "iris@helixdemo.com", false],
  ["Owen Kelly", "Support Operations", "Customer Ops", "owen@helixdemo.com", false],
  ["Farah Khan", "Data Governance Lead", "Data", "farah@helixdemo.com", false],
  ["Luca Rossi", "Platform Engineer", "Engineering", "luca@helixdemo.com", false],
] as const;

export const peopleData: Person[] = people.map(([name, role, department, email, current], index) => ({
  ...baseEntity(id("PER", index + 1, 3), id("PER", 1, 3), -160 + index),
  name,
  role,
  department,
  email,
  ...(current ? { isCurrentUser: true } : {}),
}));
