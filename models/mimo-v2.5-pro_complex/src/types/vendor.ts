import type { ID, ISO, VendorTier } from "./enums";
import type { ActivityEvent } from "./activity";

export interface Vendor {
  id: ID;
  name: string;
  category: string;
  tier: VendorTier;
  status: "active" | "inactive" | "pending_review";
  ownerId: ID;
  monthlySpend: number;
  contractStart: ISO;
  contractEnd: ISO;
  questionnaireCompletion: number;
  dataProcessed: string[];
  dataResidency: string;
  contactEmail: string;
  createdAt: ISO;
  updatedAt: ISO;
  activity: ActivityEvent[];
}
