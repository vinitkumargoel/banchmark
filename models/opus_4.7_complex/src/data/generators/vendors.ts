// file: src/data/generators/vendors.ts
import type { Vendor, QuestionnaireCategory, QuestionnaireResponse, VendorContract } from "@/types/vendors";
import type { VendorTier } from "@/types/enums";
import type { Person } from "@/types/people";
import { code, isoDaysAgo, isoOffsetDays, pick, randInt, weighted, type Rng } from "../seed";
import { activityEvent } from "../activity-util";

interface VSeed { name: string; category: string; tier: VendorTier; services: string; data: string; }
const SEED: VSeed[] = [
  { name: "AWS", category: "Cloud infrastructure", tier: "critical", services: "Compute, storage, networking", data: "All customer data at rest" },
  { name: "Datadog", category: "Observability", tier: "high", services: "Metrics, logs, APM", data: "Application logs (may contain metadata)" },
  { name: "Snowflake", category: "Data warehouse", tier: "critical", services: "Analytics warehouse", data: "Aggregated customer datasets" },
  { name: "Okta", category: "Authentication", tier: "critical", services: "Workforce identity & SSO", data: "Employee identity records" },
  { name: "Figma", category: "Design", tier: "low", services: "Design collaboration", data: "Design files (no customer PII)" },
  { name: "Slack", category: "Communication", tier: "medium", services: "Team messaging", data: "Internal communications" },
  { name: "GitHub", category: "Source control", tier: "high", services: "Source code & CI", data: "Source code, secrets scanning" },
  { name: "Stripe", category: "Payments", tier: "critical", services: "Payment processing", data: "Cardholder & billing data" },
  { name: "HubSpot", category: "Marketing", tier: "medium", services: "CRM & marketing", data: "Prospect & contact records" },
  { name: "Notion", category: "Productivity", tier: "low", services: "Docs & wiki", data: "Internal documentation" },
  { name: "Vercel", category: "Hosting", tier: "medium", services: "Frontend hosting", data: "Static assets, edge logs" },
  { name: "Linear", category: "Dev tools", tier: "low", services: "Issue tracking", data: "Engineering issues" },
];

const Q_CATS = ["Data security", "Access control", "Encryption", "Business continuity", "Incident response", "Compliance & certifications", "Subprocessors", "Data residency", "Vulnerability management", "Personnel security", "Privacy", "Network security"];
const Q_STEMS = ["Describe your controls for", "Do you maintain documented", "How do you monitor", "Have you been independently audited for", "What is your process for"];
const SEV_W: ReadonlyArray<readonly [QuestionnaireResponse["severity"], number]> = [["ok", 62], ["low", 20], ["medium", 13], ["high", 5]];
const CONTACTS = ["Avery Stone", "Jordan Pace", "Riley Chen", "Casey Lund", "Morgan Diaz", "Taylor Brooks"];
const RESIDENCY = ["US (us-east-1)", "EU (eu-west-1)", "Multi-region (US/EU)", "US only"];

function spendFor(rng: Rng, tier: VendorTier): number {
  const ranges: Record<VendorTier, [number, number]> = { critical: [20000, 90000], high: [8000, 25000], medium: [2000, 9000], low: [200, 2500] };
  const [lo, hi] = ranges[tier];
  return Math.round(randInt(rng, lo, hi) / 50) * 50;
}

function questionnaire(rng: Rng, idx: number): { cats: QuestionnaireCategory[]; completion: number } {
  let answered = 0;
  let totalQ = 0;
  const cats = Q_CATS.map((name, ci) => {
    const qn = randInt(rng, 3, 5);
    const responses: QuestionnaireResponse[] = Array.from({ length: qn }, (_, qi) => {
      const done = rng() < 0.55 + idx * 0.02;
      totalQ++;
      if (done) answered++;
      return {
        id: `q-${ci}-${qi}`,
        question: `${pick(rng, Q_STEMS)} ${name.toLowerCase()}?`,
        answer: done ? pick(rng, ["Yes — documented and audited.", "Partial — in progress this quarter.", "Yes — see attached evidence."]) : "Awaiting response",
        severity: done ? weighted(rng, SEV_W) : "medium",
      };
    });
    const catDone = responses.filter((r) => r.answer !== "Awaiting response").length;
    return { id: `qc-${ci}`, name, completion: Math.round((catDone / qn) * 100), responses };
  });
  return { cats, completion: Math.round((answered / Math.max(1, totalQ)) * 100) };
}

export function genVendors(rng: Rng, people: Person[]): Vendor[] {
  return SEED.map((v, i) => {
    const owner = pick(rng, people);
    const id = `vnd-${i + 1}`;
    const codeStr = code("VND", i + 1, 3);
    const soon = i === 1 || i === 5 || i === 9;
    const end = soon ? isoOffsetDays(randInt(rng, 5, 29), rng) : isoOffsetDays(randInt(rng, 70, 420), rng);
    const start = isoDaysAgo(randInt(rng, 200, 600), rng);
    const { cats, completion } = questionnaire(rng, i);
    const contracts: VendorContract[] = [
      { id: `ct-${id}-1`, name: `${v.name} — Master Services Agreement`, start, end, annualValue: spendFor(rng, v.tier) * 12, renewalStatus: soon ? "expiring" : "active" },
    ];
    if (rng() > 0.5) contracts.push({ id: `ct-${id}-2`, name: `${v.name} — Data Processing Addendum`, start, end: isoOffsetDays(randInt(rng, 100, 500), rng), annualValue: 0, renewalStatus: "auto_renew" });
    const createdAt = isoDaysAgo(randInt(rng, 200, 600), rng);
    return {
      id,
      code: codeStr,
      name: v.name,
      category: v.category,
      tier: v.tier,
      status: i === 11 ? "in_review" : "active",
      ownerId: owner.id,
      monthlySpend: spendFor(rng, v.tier),
      contractStart: start,
      contractEnd: end,
      questionnaireCompletion: completion,
      questionnaire: cats,
      contracts,
      servicesProvided: v.services,
      dataProcessed: v.data,
      dataResidency: pick(rng, RESIDENCY),
      contactName: pick(rng, CONTACTS),
      contactEmail: `security@${v.name.toLowerCase().replace(/\s+/g, "")}.com`,
      linkedRiskIds: [],
      createdAt,
      updatedAt: isoDaysAgo(randInt(rng, 1, 40), rng),
      createdBy: owner.id,
      activity: [activityEvent("created", owner.id, createdAt, `onboarded ${v.name}`, "vendor", id, codeStr)],
    };
  });
}
