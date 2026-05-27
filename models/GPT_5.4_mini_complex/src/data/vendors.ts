import type { Vendor, VendorQuestionnaireAnswer } from "@/types";
import { dateForIndex, makeId, vendorSeed } from "./shared";
import { people } from "./people";
import { risks } from "./risks";

const questionnairePrompts = [
  "Security governance",
  "Access controls",
  "Encryption practices",
  "Data processing scope",
  "Incident response",
  "Business continuity",
  "Subprocessor management",
  "Data residency",
  "Retention and deletion",
  "Vulnerability management",
  "Privacy commitments",
  "Audit evidence availability",
];

export function buildVendors(): Record<string, Vendor> {
  const riskIds = Object.keys(risks);
  return Object.fromEntries(
    vendorSeed.map(([name, category, tier, spend], index) => {
      const id = makeId("VND", index);
      const questionnaire = questionnairePrompts.map((prompt, qIndex) => ({
        id: `${id}-q-${qIndex + 1}`,
        prompt,
        response: qIndex < 4 ? "Reviewed and accepted" : qIndex < 8 ? "Requires follow-up" : "Accepted with no exceptions",
        severity: (qIndex < 4 ? "low" : qIndex < 8 ? "medium" : "high") as VendorQuestionnaireAnswer["severity"],
      })) satisfies VendorQuestionnaireAnswer[];
      return [
        id,
        {
          id,
          createdAt: dateForIndex(index),
          updatedAt: dateForIndex(index),
        createdBy: makeId("PER", index % Object.keys(people).length),
          activity: [],
          name,
          category,
          tier: tier as Vendor["tier"],
          monthlySpend: spend,
          contractStartAt: dateForIndex(-365 + index * 10),
          contractEndAt: dateForIndex(15 + index * 9),
          ownerId: makeId("PER", (index + 3) % Object.keys(people).length),
          questionnaireCompletion: 45 + index * 4,
          status: (["active", "review", "watch", "active"] as const)[index % 4]!,
          services: [category, "security review", "support"],
          dataProcessed: ["account data", "support tickets", "logs"],
          dataResidency: index % 2 === 0 ? "US" : "US/EU",
          questionnaire,
          risks: riskIds.slice(index % 3, (index % 3) + 2),
        },
      ];
    }),
  );
}

export const vendors = buildVendors();
