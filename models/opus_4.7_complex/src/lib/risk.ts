// file: src/lib/risk.ts
export type RiskBand = "critical" | "high" | "medium" | "low";

/** Likelihood × impact (each 1–5) → 1–25 score. */
export function riskScore(likelihood: number, impact: number): number {
  return likelihood * impact;
}

/** Map a 1–25 score to a severity band. */
export function riskBand(score: number): RiskBand {
  if (score >= 15) return "critical";
  if (score >= 9) return "high";
  if (score >= 4) return "medium";
  return "low";
}

/** CSS variable for a severity band (used for heat-map cell intensity). */
export function bandColorVar(band: RiskBand): string {
  switch (band) {
    case "critical":
      return "var(--severity-critical)";
    case "high":
      return "var(--severity-high)";
    case "medium":
      return "var(--severity-medium)";
    case "low":
      return "var(--severity-low)";
  }
}

/** Background mix for a heat-map cell at a given count intensity (0..1). */
export function heatCellStyle(band: RiskBand, intensity: number): { backgroundColor: string; color: string } {
  const pctMix = Math.round(18 + intensity * 60);
  return {
    backgroundColor: `color-mix(in srgb, ${bandColorVar(band)} ${pctMix}%, transparent)`,
    color: intensity > 0.55 ? "#ffffff" : "var(--text-primary)",
  };
}
