import type { Vendor } from "../types";
import { makeDate } from "./seed";

const namedVendors = [
  ["AWS", "Cloud infra"],
  ["Datadog", "Observability"],
  ["Snowflake", "Data platform"],
  ["Okta", "Auth"],
  ["Figma", "Design"],
  ["Slack", "Communication"],
  ["GitHub", "Source control"],
  ["Stripe", "Payments"],
  ["HubSpot", "Marketing"],
  ["Notion", "Productivity"],
  ["Vercel", "Hosting"],
  ["Linear", "Dev tools"]
] as const;

const tiers: Vendor["tier"][] = ["critical", "high", "medium", "low"];

export const vendors: Vendor[] = namedVendors.map((item, index) => {
  const id = `VND-${(index + 1).toString().padStart(3, "0")}`;
  return {
    id,
    name: item[0],
    category: item[1],
    tier: tiers[index % tiers.length] as Vendor["tier"],
    monthlySpend: 800 + index * 420,
    ownerId: `PER-0${((index % 10) + 1).toString().padStart(2, "0")}`,
    contractStartAt: makeDate(-320 + index * 11),
    contractEndAt: makeDate(20 + index * 14),
    questionnaireCompletion: 45 + ((index * 7) % 55),
    services: ["Authentication", "Data processing", "Operational tooling"],
    dataProcessed: ["Customer account metadata", "Usage analytics"],
    dataResidency: index % 2 === 0 ? "US-East + EU-West" : "US multi-region",
    createdAt: makeDate(-340 + index * 6),
    updatedAt: makeDate(-18 + index),
    createdBy: "PER-001",
    activity: []
  };
});
