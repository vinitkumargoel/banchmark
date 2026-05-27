import type { Vendor, VendorTier } from "../types";

interface VendorSeed {
  name: string;
  category: string;
  tier: VendorTier;
  monthlySpend: number;
  dataProcessed: string[];
  dataResidency: string;
  questionnaire: number;
}

const vendorSeeds: VendorSeed[] = [
  { name: "AWS", category: "Cloud Infrastructure", tier: "critical", monthlySpend: 145000, dataProcessed: ["Customer data", "Application logs", "Backups"], dataResidency: "US-East, EU-West", questionnaire: 95 },
  { name: "Datadog", category: "Observability", tier: "high", monthlySpend: 28000, dataProcessed: ["Application logs", "Metrics", "Traces"], dataResidency: "US", questionnaire: 88 },
  { name: "Snowflake", category: "Data Platform", tier: "critical", monthlySpend: 67000, dataProcessed: ["Analytics data", "Customer PII", "Financial data"], dataResidency: "US, EU", questionnaire: 92 },
  { name: "Okta", category: "Identity & Access", tier: "critical", monthlySpend: 18500, dataProcessed: ["Employee credentials", "SSO tokens", "MFA data"], dataResidency: "US", questionnaire: 100 },
  { name: "Figma", category: "Design", tier: "low", monthlySpend: 4200, dataProcessed: ["Design files", "User research"], dataResidency: "US", questionnaire: 75 },
  { name: "Slack", category: "Communication", tier: "medium", monthlySpend: 12800, dataProcessed: ["Messages", "Files", "User data"], dataResidency: "US", questionnaire: 90 },
  { name: "GitHub", category: "Source Control", tier: "high", monthlySpend: 8500, dataProcessed: ["Source code", "Issues", "CI/CD configs"], dataResidency: "US", questionnaire: 94 },
  { name: "Stripe", category: "Payments", tier: "critical", monthlySpend: 22000, dataProcessed: ["Payment data", "Customer PII", "Transaction logs"], dataResidency: "US, EU", questionnaire: 98 },
  { name: "HubSpot", category: "Marketing", tier: "medium", monthlySpend: 6800, dataProcessed: ["Marketing contacts", "Email campaigns", "Analytics"], dataResidency: "US", questionnaire: 82 },
  { name: "Notion", category: "Productivity", tier: "low", monthlySpend: 3200, dataProcessed: ["Documents", "Project data"], dataResidency: "US", questionnaire: 78 },
  { name: "Vercel", category: "Hosting", tier: "high", monthlySpend: 9500, dataProcessed: ["Application code", "Edge functions", "Analytics"], dataResidency: "Global", questionnaire: 85 },
  { name: "Linear", category: "Dev Tools", tier: "low", monthlySpend: 2800, dataProcessed: ["Project data", "Issues", "User data"], dataResidency: "US", questionnaire: 80 },
];

export function createVendors(): Vendor[] {
  return vendorSeeds.map((seed, i) => {
    const contractStart = new Date(Date.now() - ((i * 45 + 60) * 86400000)).toISOString();
    const contractEnd = new Date(Date.now() + ((i * 30 + 30) * 86400000)).toISOString();
    const ownerIdx = i % 11;

    return {
      id: `VND-${String(i + 1).padStart(5, "0")}`,
      name: seed.name,
      category: seed.category,
      tier: seed.tier,
      status: "active" as const,
      ownerId: `p${String(ownerIdx + 1).padStart(2, "0")}`,
      monthlySpend: seed.monthlySpend,
      contractStart,
      contractEnd,
      questionnaireCompletion: seed.questionnaire,
      dataProcessed: seed.dataProcessed,
      dataResidency: seed.dataResidency,
      contactEmail: `security@${seed.name.toLowerCase().replace(/\s+/g, "")}.com`,
      createdAt: contractStart,
      updatedAt: contractStart,
      activity: [],
    };
  });
}
