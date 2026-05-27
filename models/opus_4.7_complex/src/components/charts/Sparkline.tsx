// file: src/components/charts/Sparkline.tsx
import { Line, LineChart, ResponsiveContainer } from "recharts";

type SparkTone = "accent" | "success" | "warning" | "danger" | "info";
const TONE: Record<SparkTone, string> = {
  accent: "var(--text-secondary)",
  success: "var(--success-fg)",
  warning: "var(--warning-fg)",
  danger: "var(--danger-fg)",
  info: "var(--info-fg)",
};

/** Compact 30-point trend line. No axes, grid or tooltip. */
export function Sparkline({ data, tone = "accent", height = 32 }: { data: number[]; tone?: SparkTone; height?: number }) {
  const points = data.map((v, i) => ({ i, v }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={points} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
        <Line type="monotone" dataKey="v" stroke={TONE[tone]} strokeWidth={1.5} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
