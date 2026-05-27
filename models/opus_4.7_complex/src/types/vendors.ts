// file: src/types/vendors.ts
import type { BaseEntity, ID, ISO } from "./core";
import type { VendorStatus, VendorTier } from "./enums";

export interface VendorContract {
  id: ID;
  name: string;
  start: ISO;
  end: ISO;
  annualValue: number;
  renewalStatus: "auto_renew" | "expiring" | "active" | "expired";
}

export interface QuestionnaireResponse {
  id: string;
  question: string;
  answer: string;
  severity: "ok" | "low" | "medium" | "high";
}

export interface QuestionnaireCategory {
  id: string;
  name: string;
  completion: number;
  responses: QuestionnaireResponse[];
}

export interface Vendor extends BaseEntity {
  code: string;
  name: string;
  category: string;
  tier: VendorTier;
  status: VendorStatus;
  ownerId: ID;
  monthlySpend: number;
  contractStart: ISO;
  contractEnd: ISO;
  questionnaireCompletion: number;
  questionnaire: QuestionnaireCategory[];
  contracts: VendorContract[];
  servicesProvided: string;
  dataProcessed: string;
  dataResidency: string;
  contactName: string;
  contactEmail: string;
  linkedRiskIds: ID[];
}
