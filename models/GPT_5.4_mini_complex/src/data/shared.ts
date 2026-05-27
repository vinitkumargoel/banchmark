import { hashString, createSeededRng, isoDaysAgo, isoDaysFromNow } from "@/lib/seed";
import type { FrameworkKey, ID, ISO } from "@/types";

export const BASE_DATE = new Date("2026-01-06T09:00:00.000Z").getTime();

export const frameworkMeta: Record<FrameworkKey, { name: string; version: string; ownerIndex: number; sectionTitles: string[]; controlCount: number }> = {
  soc2: {
    name: "SOC 2 Type II",
    version: "2026",
    ownerIndex: 0,
    sectionTitles: ["CC1 Control Environment", "CC2 Communication", "CC3 Risk Assessment", "CC4 Monitoring", "CC5 Control Activities", "CC6 Logical & Physical Access", "CC7 System Operations", "CC8 Change Management", "CC9 Risk Mitigation"],
    controlCount: 72,
  },
  iso27001: {
    name: "ISO 27001",
    version: "2022",
    ownerIndex: 1,
    sectionTitles: ["A.5 Information Security Policies", "A.6 Organization of Information Security", "A.7 Human Resource Security", "A.8 Asset Management", "A.9 Access Control", "A.10 Cryptography", "A.11 Physical Security", "A.12 Operations Security", "A.13 Communications Security", "A.14 System Acquisition", "A.15 Supplier Relationships", "A.16 Incident Management", "A.17 Business Continuity", "A.18 Compliance"],
    controlCount: 54,
  },
  hipaa: {
    name: "HIPAA Security Rule",
    version: "2024",
    ownerIndex: 2,
    sectionTitles: ["Administrative Safeguards", "Physical Safeguards", "Technical Safeguards"],
    controlCount: 18,
  },
  gdpr: {
    name: "GDPR",
    version: "2025",
    ownerIndex: 3,
    sectionTitles: ["Lawfulness & Consent", "Data Subject Rights", "Processor Governance", "Privacy by Design", "Breach Response"],
    controlCount: 15,
  },
  pci_dss: {
    name: "PCI DSS",
    version: "4.0",
    ownerIndex: 4,
    sectionTitles: ["Network Security", "Vulnerability Management", "Access Control", "Monitoring & Testing", "Policy & Governance"],
    controlCount: 12,
  },
};

export const peopleSeed = [
  { name: "Alicia Menon", role: "Head of Security", department: "Security" },
  { name: "Mateo Alvarez", role: "GRC Analyst", department: "Security" },
  { name: "Priya Nair", role: "Staff SRE", department: "Engineering" },
  { name: "Noah Okafor", role: "Engineering Manager", department: "Platform" },
  { name: "Sara Cohen", role: "IT Operations Lead", department: "IT" },
  { name: "Leah Romano", role: "Legal Counsel", department: "Legal" },
  { name: "Jun Park", role: "Security Engineer", department: "Security" },
  { name: "Fatima Rahman", role: "Privacy Manager", department: "Legal" },
  { name: "Henry Tan", role: "Product Manager", department: "Product" },
  { name: "Elena Petrova", role: "Finance Systems Lead", department: "Finance" },
  { name: "Omar Haddad", role: "Compliance Manager", department: "Security" },
  { name: "Jules Martin", role: "Customer Support Lead", department: "Support" },
  { name: "Camila Souza", role: "Procurement Manager", department: "Operations" },
  { name: "Grace Chen", role: "Deputy CISO", department: "Security" },
  { name: "Tariq Saleh", role: "Platform Engineer", department: "Engineering" },
] as const;

export const vendorSeed = [
  ["AWS", "Cloud infra", "critical", 28000],
  ["Datadog", "Observability", "high", 12000],
  ["Snowflake", "Cloud infra", "high", 18000],
  ["Okta", "Auth", "critical", 9500],
  ["Figma", "Design", "medium", 2400],
  ["Slack", "Communication", "medium", 6800],
  ["GitHub", "Source control", "high", 7600],
  ["Stripe", "Payments", "critical", 4200],
  ["HubSpot", "Marketing", "medium", 5200],
  ["Notion", "Productivity", "low", 1600],
  ["Vercel", "Hosting", "high", 3800],
  ["Linear", "Dev tools", "medium", 1800],
] as const;

export const controlPhrases = [
  "access reviews are completed quarterly",
  "system logs are centrally retained",
  "evidence is gathered through automated collectors",
  "approvals are recorded before release",
  "backups are verified on a fixed cadence",
  "privileged access is time-bound and reviewed",
  "vendor risk checks complete before onboarding",
  "incident response drills are logged",
  "policy exceptions are tracked to closure",
  "data classification drives handling controls",
  "production changes require peer review",
  "asset inventory reconciles monthly",
] as const;

export function seedRng(label: string): () => number {
  return createSeededRng(hashString(label));
}

export function repeatValue<T extends string>(value: T, count: number): T[] {
  return Array.from({ length: count }, () => value);
}

export function makeId(prefix: string, index: number): ID {
  return `${prefix}-${String(index + 1).padStart(5, "0")}`;
}

export function pickSectionIndex(sectionCount: number, controlIndex: number): number {
  return controlIndex % sectionCount;
}

export function dateForIndex(index: number): ISO {
  return new Date(BASE_DATE + index * 24 * 60 * 60 * 1000).toISOString();
}

export function datedFromNow(days: number): ISO {
  return isoDaysFromNow(days, BASE_DATE);
}

export function datedAgo(days: number): ISO {
  return isoDaysAgo(days, BASE_DATE);
}
