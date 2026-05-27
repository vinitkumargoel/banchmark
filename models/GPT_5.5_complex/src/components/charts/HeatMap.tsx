import type { Risk } from "../../types/domain";

type Props = { risks: Risk[]; onCellClick?: (likelihood: number, impact: number) => void };

export function HeatMap({ risks, onCellClick }: Props) {
  return (
    <div className="grid grid-cols-5 gap-1">
      {[5, 4, 3, 2, 1].map((impact) => [1, 2, 3, 4, 5].map((likelihood) => {
        const count = risks.filter((risk) => risk.likelihood === likelihood && risk.impact === impact).length;
        const score = likelihood * impact;
        return (
          <button
            key={`${likelihood}-${impact}`}
            type="button"
            onClick={() => onCellClick?.(likelihood, impact)}
            className="min-h-12 rounded border border-[var(--border-subtle)] p-1 text-left text-xs"
            style={{ background: color(score), color: score > 14 ? "#fff" : "var(--text-primary)" }}
          >
            <span className="block font-semibold">{count}</span>
            <span>L{likelihood} I{impact}</span>
          </button>
        );
      }))}
    </div>
  );
}

function color(score: number): string {
  if (score >= 20) return "var(--severity-critical)";
  if (score >= 12) return "var(--severity-high)";
  if (score >= 6) return "var(--warning-bg)";
  return "var(--success-bg)";
}
