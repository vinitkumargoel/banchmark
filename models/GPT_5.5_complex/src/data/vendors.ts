import type { Vendor, VendorTier } from "../types/domain";
import { baseEntity, id, iso, pick } from "./helpers";

const vendors = [
  ["AWS", "Cloud infra", "critical"],
  ["Datadog", "Observability", "high"],
  ["Snowflake", "Data warehouse", "critical"],
  ["Okta", "Auth", "critical"],
  ["Figma", "Design", "medium"],
  ["Slack", "Communication", "high"],
  ["GitHub", "Source control", "critical"],
  ["Stripe", "Payments", "high"],
  ["HubSpot", "Marketing", "medium"],
  ["Notion", "Productivity", "low"],
  ["Vercel", "Hosting", "high"],
  ["Linear", "Dev tools", "medium"],
] as const;

const categoryNames = ["Access controls", "Encryption", "Availability", "Incident response", "Privacy", "Subprocessors", "Business continuity", "Logging", "Data deletion", "Change management", "Compliance reports", "Support process"] as const;

export const vendorsData: Vendor[] = vendors.map(([name, category, tier], index) => ({
  ...baseEntity(id("VEN", index + 1, 3), pick(["PER-002", "PER-005", "PER-008"], index), -200 + index),
  name,
  category,
  tier: tier as VendorTier,
  ownerId: pick(["PER-002", "PER-005", "PER-008", "PER-011"], index),
  monthlySpend: 2400 + index * 3250,
  renewalDate: iso(12 + index * 17),
  questionnaireCompletion: 62 + ((index * 7) % 38),
  contact: `security@${name.toLowerCase().replace(/\s+/g, "")}.example`,
  services: `${category} services used by production and internal teams.`,
  dataProcessed: pick(["Customer metadata", "Employee identity data", "Product telemetry", "Billing records"], index),
  residency: pick(["US", "EU", "US and EU", "Global"], index),
  contracts: [
    { id: id("CON", index * 2 + 1, 4), start: iso(-360 + index), end: iso(12 + index * 17), value: 36_000 + index * 12_000, status: "active" },
    { id: id("CON", index * 2 + 2, 4), start: iso(-720 + index), end: iso(-365 + index), value: 28_000 + index * 10_000, status: "superseded" },
  ],
  questionnaire: categoryNames.map((question, qIndex) => ({
    id: id("QUE", index * 12 + qIndex + 1, 4),
    name: question,
    completion: Math.min(100, 48 + ((index + qIndex) * 9) % 55),
    severity: pick(["low", "medium", "high"] as const, index + qIndex),
    responses: [
      `${name} provided a current response for ${question.toLowerCase()}.`,
      `Reviewer notes are tracked with renewal evidence.`,
    ],
  })),
}));
