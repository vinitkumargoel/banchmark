// file: src/data/vendors.ts
import type { Vendor } from "../types";
import { createRng, randomDate, pick, randomInt } from "./seed";
import { people } from "./people";
import { risks } from "./risks";

const rng = createRng(3333);
const now = new Date().toISOString();

interface VendorTemplate {
  name: string;
  category: "Cloud infrastructure" | "Observability" | "Auth" | "Design" | "Communication" | "Source control" | "Payments" | "Marketing" | "Productivity" | "Hosting" | "Dev tools";
  monthlySpend: number;
}

const vendorTemplates: VendorTemplate[] = [
  { name: "Amazon Web Services", category: "Cloud infrastructure", monthlySpend: 48500 },
  { name: "Datadog", category: "Observability", monthlySpend: 12400 },
  { name: "Snowflake", category: "Cloud infrastructure", monthlySpend: 8900 },
  { name: "Okta", category: "Auth", monthlySpend: 6200 },
  { name: "Figma", category: "Design", monthlySpend: 3400 },
  { name: "Slack", category: "Communication", monthlySpend: 2800 },
  { name: "GitHub", category: "Source control", monthlySpend: 5100 },
  { name: "Stripe", category: "Payments", monthlySpend: 7200 },
  { name: "HubSpot", category: "Marketing", monthlySpend: 4100 },
  { name: "Notion", category: "Productivity", monthlySpend: 1800 },
  { name: "Vercel", category: "Hosting", monthlySpend: 2500 },
  { name: "Linear", category: "Dev tools", monthlySpend: 1200 },
];

const riskIds = risks.map((r) => r.id);

function generateVendors(): Vendor[] {
  const ownerIds = people.map((p) => p.id);

  return vendorTemplates.map((vt, i) => {
    const tier = i < 4 ? "critical" : i < 7 ? "high" : i < 10 ? "medium" : "low";
    const startDate = randomDate(180, 730, rng);
    const endDate = new Date(startDate);
    endDate.setFullYear(endDate.getFullYear() + (i % 2 === 0 ? 1 : 2));
    const renewalStatus = i === 3 ? "expiring" as const : i === 5 ? "renewing" as const : "active" as const;
    const qComp = randomInt(40, 100, rng);
    const linkedRisks = new Set<string>();
    for (let j = 0; j < randomInt(0, 2, rng); j++) linkedRisks.add(pick(riskIds, rng));

    return {
      id: `VND-${String(i + 1).padStart(5, "0")}`,
      name: vt.name,
      category: vt.category,
      tier,
      monthlySpend: vt.monthlySpend,
      ownerId: pick(ownerIds, rng),
      contracts: [
        {
          id: `CNT-${String(i + 1).padStart(5, "0")}`,
          name: `${vt.name} Enterprise Agreement`,
          startDate,
          endDate: endDate.toISOString(),
          renewalStatus,
        },
      ],
      questionnaireCompletion: qComp,
      contactInfo: { email: `vendor-relations@${vt.name.toLowerCase().replace(/\s+/g, "")}.com` },
      servicesProvided: `${vt.name} ${vt.category.toLowerCase()} services`,
      dataProcessed: pick(["Customer PII", "Logs only", "Metadata", "Payment data", "None"], rng),
      dataResidency: pick(["US East", "US West", "EU (Frankfurt)", "EU (Ireland)", "Global"], rng),
      linkedRiskIds: [...linkedRisks],
      activity: [],
      createdAt: now,
      updatedAt: now,
      createdBy: "P-00001",
    };
  });
}

export const vendors: Vendor[] = generateVendors();