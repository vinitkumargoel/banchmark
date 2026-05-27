import { buildActivity, buildBase, makeId } from "@/data/shared";
import type { Person, Risk, Vendor } from "@/types/domain";

const vendorSeed = [
  ["AWS", "Cloud infra"], ["Datadog", "Observability"], ["Snowflake", "Data platform"],
  ["Okta", "Auth"], ["Figma", "Design"], ["Slack", "Communication"], ["GitHub", "Source control"],
  ["Stripe", "Payments"], ["HubSpot", "Marketing"], ["Notion", "Productivity"], ["Vercel", "Hosting"], ["Linear", "Dev tools"],
] as const;

export function buildVendors(people: Person[], risks: Risk[]) {
  return vendorSeed.map<Vendor>(([name, category], index) =>
    buildBase(
      {
        id: makeId("vnd", index + 1),
        kind: "vendor",
        name,
        category,
        tier: (["critical", "high", "medium", "low"] as const)[index % 4]!,
        status: index % 3 === 0 ? "due" : index % 4 === 0 ? "review" : "active",
        monthlySpend: 1200 + index * 950,
        ownerId: people[(index + 2) % people.length]!.id,
        contractStart: `2025-${String((index % 9) + 1).padStart(2, "0")}-05T12:00:00Z`,
        contractEnd: `2026-${String((index % 9) + 4).padStart(2, "0")}-22T12:00:00Z`,
        questionnaireCompletion: 48 + (index % 6) * 9,
        services: ["Identity", "Monitoring", "Data processing"],
        dataProcessed: "Customer account metadata and internal operational telemetry.",
        dataResidency: index % 2 === 0 ? "United States" : "United States + EU",
        contacts: [`owner@${name.toLowerCase()}.com`, `security@${name.toLowerCase()}.com`],
        questions: Array.from({ length: 12 }, (_, categoryIndex) => ({
          id: makeId("vqc", index * 12 + categoryIndex + 1),
          title: `Category ${categoryIndex + 1}`,
          completion: 55 + ((categoryIndex + index) % 5) * 10,
          questions: Array.from({ length: 3 }, (_, questionIndex) => ({
            question: `Question ${questionIndex + 1} for ${name}`,
            response: "Documented with an annual control review and named owner.",
            severity: (["good", "review", "concern"] as const)[(questionIndex + index) % 3]!,
          })),
        })),
        contracts: Array.from({ length: 2 }, (_, contractIndex) => ({
          id: makeId("vct", index * 2 + contractIndex + 1),
          title: contractIndex === 0 ? "Master Services Agreement" : "Data Processing Addendum",
          startDate: `2025-0${contractIndex + 1}-08T12:00:00Z`,
          endDate: `2026-1${contractIndex + 1}-08T12:00:00Z`,
        })),
        linkedRiskIds: risks.slice(index, index + 2).map((risk) => risk.id),
      },
      people[0]!.id,
      [buildActivity(makeId("vnd", index + 1), "vendor", people[(index + 2) % people.length]!.id, "Vendor review updated", -7 - index, 1500 + index)],
      -140 + index,
    ),
  );
}
