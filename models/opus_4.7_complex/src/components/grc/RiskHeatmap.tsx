// file: src/components/grc/RiskHeatmap.tsx
import { useMemo } from "react";
import type { Risk } from "@/types/risks";
import { riskBand, heatCellStyle } from "@/lib/risk";
import { cn } from "@/lib/cn";

interface RiskHeatmapProps {
  risks: Risk[];
  selected?: { likelihood: number; impact: number } | null;
  onSelect?: (likelihood: number, impact: number) => void;
  compact?: boolean;
}

const LEVELS = [1, 2, 3, 4, 5];

export function RiskHeatmap({ risks, selected, onSelect, compact = false }: RiskHeatmapProps) {
  const grid = useMemo(() => {
    const g: number[][] = Array.from({ length: 6 }, () => Array.from({ length: 6 }, () => 0));
    for (const r of risks) if (r.likelihood >= 1 && r.likelihood <= 5 && r.impact >= 1 && r.impact <= 5) g[r.impact]![r.likelihood]!++;
    return g;
  }, [risks]);
  const max = Math.max(1, ...grid.flat());
  const cellSize = compact ? "size-8 text-[11px]" : "size-12 text-[13px]";

  return (
    <div className="inline-flex flex-col gap-1">
      <div className="flex">
        <div className="flex flex-col-reverse">
          {/* spacer for impact axis label handled below */}
        </div>
        <div>
          {[...LEVELS].reverse().map((impact) => (
            <div key={impact} className="flex items-center gap-1">
              <span className="tnum w-4 text-right text-[10px] text-tertiary">{impact}</span>
              {LEVELS.map((likelihood) => {
                const count = grid[impact]![likelihood]!;
                const band = riskBand(likelihood * impact);
                const isSel = selected?.likelihood === likelihood && selected?.impact === impact;
                return (
                  <button
                    key={likelihood}
                    type="button"
                    disabled={!onSelect}
                    onClick={() => onSelect?.(likelihood, impact)}
                    style={heatCellStyle(band, count === 0 ? 0 : count / max)}
                    className={cn(
                      "grid place-items-center rounded-[4px] font-semibold tabular-nums transition-all",
                      cellSize,
                      onSelect && "hover:ring-2 hover:ring-focus",
                      isSel && "ring-2 ring-focus",
                    )}
                    aria-label={`Likelihood ${likelihood}, impact ${impact}: ${count} risks`}
                  >
                    {count > 0 ? count : ""}
                  </button>
                );
              })}
            </div>
          ))}
          <div className="mt-1 flex items-center gap-1">
            <span className="w-4" />
            {LEVELS.map((l) => <span key={l} className={cn("tnum text-center text-[10px] text-tertiary", compact ? "w-8" : "w-12")}>{l}</span>)}
          </div>
        </div>
      </div>
      {!compact && (
        <p className="pl-5 text-[11px] text-tertiary">Likelihood → · Impact ↑</p>
      )}
    </div>
  );
}
