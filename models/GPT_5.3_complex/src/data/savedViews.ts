export interface SavedViewSeed {
  id: string;
  page: string;
  name: string;
  filters: Record<string, string>;
}

export const savedViewSeed: SavedViewSeed[] = [
  { id: "SV-C-1", page: "controls", name: "Failing", filters: { status: "failing" } },
  { id: "SV-C-2", page: "controls", name: "No evidence", filters: { evidence: "missing" } },
  { id: "SV-R-1", page: "risks", name: "High impact", filters: { minScore: "15" } },
  { id: "SV-R-2", page: "risks", name: "Needs treatment", filters: { status: "identified,assessed" } },
  { id: "SV-E-1", page: "evidence", name: "Expiring soon", filters: { status: "expiring_soon" } },
  { id: "SV-E-2", page: "evidence", name: "SOC 2", filters: { framework: "soc2" } }
];
