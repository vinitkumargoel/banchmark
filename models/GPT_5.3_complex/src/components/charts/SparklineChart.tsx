import { Line, LineChart, ResponsiveContainer } from "recharts";

interface SparklineChartProps {
  values: number[];
}

export function SparklineChart({ values }: SparklineChartProps) {
  const data = values.map((value, index) => ({ index, value }));
  return (
    <div className="h-8 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={1.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
