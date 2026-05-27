// file: src/components/charts/FrameworkHealthChart.tsx
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export interface HealthRow {
  name: string;
  implemented: number;
  in_progress: number;
  needs_review: number;
  failing: number;
  not_started: number;
}

const SEGMENTS: Array<{ key: keyof Omit<HealthRow, "name">; label: string; color: string }> = [
  { key: "implemented", label: "Implemented", color: "var(--success-fg)" },
  { key: "in_progress", label: "In progress", color: "var(--info-fg)" },
  { key: "needs_review", label: "Needs review", color: "var(--warning-fg)" },
  { key: "failing", label: "Failing", color: "var(--danger-fg)" },
  { key: "not_started", label: "Not started", color: "var(--border-strong)" },
];

export function FrameworkHealthChart({ data }: { data: HealthRow[] }) {
  return (
    <div>
      <ResponsiveContainer width="100%" height={data.length * 40 + 8}>
        <BarChart layout="vertical" data={data} margin={{ top: 0, right: 8, bottom: 0, left: 0 }} barCategoryGap="28%">
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" width={76} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--text-secondary)" }} />
          <Tooltip
            cursor={{ fill: "var(--bg-surface-2)" }}
            contentStyle={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: 8, fontSize: 12, color: "var(--text-primary)" }}
            labelStyle={{ color: "var(--text-primary)", fontWeight: 600 }}
          />
          {SEGMENTS.map((s, i) => (
            <Bar key={s.key} dataKey={s.key} name={s.label} stackId="a" fill={s.color} radius={i === 0 ? [3, 0, 0, 3] : i === SEGMENTS.length - 1 ? [0, 3, 3, 0] : 0} />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
        {SEGMENTS.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1 text-[11px] text-tertiary">
            <span className="size-2 rounded-[2px]" style={{ background: s.color }} /> {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
