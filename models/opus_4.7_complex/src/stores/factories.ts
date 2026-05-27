// file: src/stores/factories.ts
import type { ID } from "@/types/core";
import type { Control } from "@/types/controls";
import type { Risk } from "@/types/risks";
import type { Vendor } from "@/types/vendors";
import type { ControlStatus, FrameworkKey, RiskTreatment, VendorTier } from "@/types/enums";
import { activityEvent } from "@/data/activity-util";
import { riskScore } from "@/lib/risk";

let n = 0;
const nowISO = (): string => new Date().toISOString();
const newCode = (prefix: string, width = 4): string => `${prefix}-${String(9000 + ++n).padStart(width, "0")}`;

export interface NewControlInput {
  name: string;
  description: string;
  ownerId: ID;
  status: ControlStatus;
  frameworks: FrameworkKey[];
}

export function buildControl(input: NewControlInput, actorId: ID): Control {
  const id = `ctl-rt-${n + 1}`;
  const code = newCode("CTL", 5);
  const at = nowISO();
  return {
    id,
    code,
    name: input.name,
    description: input.description,
    implementationGuidance: "Document the standard operating procedure for this control.",
    testProcedure: "Inspect configuration and a sample of records each review period.",
    status: input.status,
    ownerId: input.ownerId,
    frameworkRequirements: input.frameworks.map((f) => ({ framework: f, sectionId: "", requirementId: "—" })),
    evidenceIds: [],
    lastReviewed: null,
    nextReview: null,
    reviewCadenceDays: 90,
    comments: [],
    createdAt: at,
    updatedAt: at,
    createdBy: actorId,
    activity: [activityEvent("created", actorId, at, `created ${code}`, "control", id, code)],
  };
}

export interface NewRiskInput {
  title: string;
  description: string;
  ownerId: ID;
  category: string;
  likelihood: number;
  impact: number;
  treatment: RiskTreatment;
  treatmentPlan: string;
  linkedControlIds: ID[];
  nextReview: string;
  transferProvider?: string;
  acceptanceRationale?: string;
  avoidancePlan?: string;
}

export function buildRisk(input: NewRiskInput, actorId: ID): Risk {
  const id = `risk-rt-${n + 1}`;
  const code = newCode("RSK", 3);
  const at = nowISO();
  const inherent = riskScore(input.likelihood, input.impact);
  return {
    id,
    code,
    title: input.title,
    description: input.description,
    ownerId: input.ownerId,
    category: input.category,
    likelihood: input.likelihood,
    impact: input.impact,
    inherentScore: inherent,
    residualScore: input.treatment === "accept" ? inherent : Math.max(1, Math.round(inherent * 0.6)),
    treatment: input.treatment,
    treatmentPlan: input.treatmentPlan,
    status: "identified",
    linkedControlIds: input.linkedControlIds,
    mitigatingActions: [],
    nextReview: input.nextReview,
    comments: [],
    ...(input.transferProvider ? { transferProvider: input.transferProvider } : {}),
    ...(input.acceptanceRationale ? { acceptanceRationale: input.acceptanceRationale } : {}),
    ...(input.avoidancePlan ? { avoidancePlan: input.avoidancePlan } : {}),
    createdAt: at,
    updatedAt: at,
    createdBy: actorId,
    activity: [activityEvent("created", actorId, at, `opened ${code}`, "risk", id, code)],
  };
}

export interface NewVendorInput {
  name: string;
  category: string;
  tier: VendorTier;
  ownerId: ID;
  monthlySpend: number;
  servicesProvided: string;
  dataProcessed: string;
  dataResidency: string;
}

export function buildVendor(input: NewVendorInput, actorId: ID): Vendor {
  const id = `vnd-rt-${n + 1}`;
  const code = newCode("VND", 3);
  const at = nowISO();
  return {
    id,
    code,
    name: input.name,
    category: input.category,
    tier: input.tier,
    status: "in_review",
    ownerId: input.ownerId,
    monthlySpend: input.monthlySpend,
    contractStart: at,
    contractEnd: new Date(Date.now() + 365 * 86_400_000).toISOString(),
    questionnaireCompletion: 0,
    questionnaire: [],
    contracts: [],
    servicesProvided: input.servicesProvided,
    dataProcessed: input.dataProcessed,
    dataResidency: input.dataResidency,
    contactName: "—",
    contactEmail: `security@${input.name.toLowerCase().replace(/\s+/g, "")}.com`,
    linkedRiskIds: [],
    createdAt: at,
    updatedAt: at,
    createdBy: actorId,
    activity: [activityEvent("created", actorId, at, `onboarded ${input.name}`, "vendor", id, code)],
  };
}
