import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface FrameworkBarRow {
  framework: string;
  implemented: number;
  inProgress: number;
  failing: number;
}

interface StackedFrameworkBarsProps {
  rows: FrameworkBarRow[];
}

export function StackedFrameworkBars({ rows }: StackedFrameworkBarsProps) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical">
          <CartesianGrid strokeDasharray="2 2" stroke="var(--border-subtle)" />
          <XAxis type="number" />
          <YAxis dataKey="framework" type="category" width={90} />
          <Tooltip />
          <Bar dataKey="implemented" stackId="a" fill="var(--success-fg)" />
          <Bar dataKey="inProgress" stackId="a" fill="var(--info-fg)" />
          <Bar dataKey="failing" stackId="a" fill="var(--danger-fg)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
