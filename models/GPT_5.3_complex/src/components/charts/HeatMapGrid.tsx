interface HeatMapGridProps {
  values: number[][];
  onCellClick?: (x: number, y: number) => void;
}

function cellColor(value: number): string {
  if (value > 8) return "var(--severity-critical)";
  if (value > 5) return "var(--severity-high)";
  if (value > 2) return "var(--severity-medium)";
  if (value > 0) return "var(--severity-low)";
  return "var(--bg-surface-2)";
}

export function HeatMapGrid({ values, onCellClick }: HeatMapGridProps) {
  return (
    <div className="grid grid-cols-5 gap-1">
      {values.map((row, y) =>
        row.map((value, x) => (
          <button
            key={`${x}-${y}`}
            type="button"
            onClick={() => onCellClick?.(x + 1, y + 1)}
            className="flex h-12 items-center justify-center rounded-[6px] text-xs font-medium text-white"
            style={{ backgroundColor: cellColor(value) }}
          >
            {value}
          </button>
        ))
      )}
    </div>
  );
}
