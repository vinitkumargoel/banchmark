// file: src/stores/draftStore.ts
import { create } from "zustand";
import type { RiskTreatment } from "@/types/enums";

export interface RiskDraft {
  step: number;
  title: string;
  description: string;
  category: string;
  ownerId: string;
  likelihood: number;
  impact: number;
  treatment: RiskTreatment;
  treatmentPlan: string;
  transferProvider: string;
  acceptanceRationale: string;
  avoidancePlan: string;
  linkedControlIds: string[];
  nextReview: string;
}

export function emptyRiskDraft(ownerId: string): RiskDraft {
  return {
    step: 0,
    title: "",
    description: "",
    category: "Access management",
    ownerId,
    likelihood: 3,
    impact: 3,
    treatment: "mitigate",
    treatmentPlan: "",
    transferProvider: "",
    acceptanceRationale: "",
    avoidancePlan: "",
    linkedControlIds: [],
    nextReview: new Date(Date.now() + 90 * 86_400_000).toISOString().slice(0, 10),
  };
}

interface DraftState {
  riskDraft: RiskDraft | null;
  setRiskDraft: (patch: Partial<RiskDraft>) => void;
  initRiskDraft: (ownerId: string) => void;
  resetRiskDraft: () => void;
}

/** Wizard draft autosave — survives closing/reopening the modal in a session. */
export const useDraftStore = create<DraftState>((set, get) => ({
  riskDraft: null,
  setRiskDraft: (patch) => {
    const current = get().riskDraft;
    if (current) set({ riskDraft: { ...current, ...patch } });
  },
  initRiskDraft: (ownerId) => {
    if (!get().riskDraft) set({ riskDraft: emptyRiskDraft(ownerId) });
  },
  resetRiskDraft: () => set({ riskDraft: null }),
}));
