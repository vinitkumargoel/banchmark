import { clsx } from "clsx";
import type { Risk } from "../../types";

interface RiskHeatMapProps {
  risks: Risk[];
  onRiskClick?: (risk: Risk) => void;
}

const CELL_COLOR = (likelihood: number, impact: number): string => {
  const score = likelihood * impact;
  if (score >= 20) return "bg-red-100 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300";
  if (score >= 12) return "bg-orange-50 border-orange-200 text-orange-800 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-300";
  if (score >= 6) return "bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-300";
  return "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300";
};

const LABEL_STYLE = (score: number): string => {
  if (score >= 20) return "text-red-600 dark:text-red-400";
  if (score >= 12) return "text-orange-600 dark:text-orange-400";
  if (score >= 6) return "text-yellow-600 dark:text-yellow-400";
  return "text-green-600 dark:text-green-400";
};

const LIKELIHOOD_LABELS = ["Rare", "Unlikely", "Possible", "Likely", "Almost Certain"];
const IMPACT_LABELS = ["Negligible", "Minor", "Moderate", "Major", "Catastrophic"];

export function RiskHeatMap({ risks, onRiskClick }: RiskHeatMapProps) {
  function getRisksAt(likelihood: number, impact: number): Risk[] {
    return risks.filter((r) => r.likelihood === likelihood && r.impact === impact);
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-1">Risk Heat Map</h2>
        <p className="text-xs text-[var(--text-tertiary)]">Click on a cell to explore risks at that likelihood × impact intersection.</p>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-[480px]">
          {/* Column headers (Impact) */}
          <div className="flex items-center gap-1 mb-1 pl-28">
            <p className="text-xs text-[var(--text-tertiary)] font-medium w-full text-center">Impact →</p>
          </div>
          <div className="flex items-center gap-1 mb-1 pl-28">
            {IMPACT_LABELS.map((label, i) => (
              <div key={i} className="w-20 text-center text-[10px] text-[var(--text-tertiary)] shrink-0">{label}</div>
            ))}
          </div>

          {/* Rows */}
          {[5, 4, 3, 2, 1].map((likelihood) => (
            <div key={likelihood} className="flex items-center gap-1 mb-1">
              {/* Row label (Likelihood) */}
              <div className="w-28 flex items-center justify-end pr-2 shrink-0">
                <span className="text-[10px] text-[var(--text-tertiary)] text-right">{LIKELIHOOD_LABELS[likelihood - 1]}</span>
              </div>
              {[1, 2, 3, 4, 5].map((impact) => {
                const cellRisks = getRisksAt(likelihood, impact);
                const score = likelihood * impact;
                return (
                  <div
                    key={impact}
                    className={clsx(
                      "w-20 h-16 rounded-[4px] border flex flex-col items-center justify-center cursor-pointer",
                      "transition-opacity hover:opacity-80",
                      CELL_COLOR(likelihood, impact)
                    )}
                    title={`L${likelihood} × I${impact} = ${score} (${cellRisks.length} risks)`}
                    onClick={() => {
                      if (cellRisks.length === 1 && onRiskClick) {
                        const risk = cellRisks[0];
                        if (risk) onRiskClick(risk);
                      }
                    }}
                  >
                    <span className={clsx("text-lg font-bold", LABEL_STYLE(score))}>{score}</span>
                    {cellRisks.length > 0 && (
                      <span className="text-[10px] font-medium">{cellRisks.length} risk{cellRisks.length !== 1 ? "s" : ""}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Y-axis label */}
          <div className="pl-2 pt-1">
            <p className="text-xs text-[var(--text-tertiary)] font-medium">↑ Likelihood</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-[var(--text-tertiary)] flex-wrap">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-green-100 border border-green-200" />Low (1–5)</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-yellow-50 border border-yellow-200" />Medium (6–11)</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-orange-50 border border-orange-200" />High (12–19)</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-red-100 border border-red-200" />Critical (20–25)</span>
      </div>
    </div>
  );
}
