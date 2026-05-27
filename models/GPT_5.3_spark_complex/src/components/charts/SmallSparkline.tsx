import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  data: number[];
}

export function SmallSparkline({ data }: Props) {
  const rows = data.map((value, index) => ({ x: index, value }));
  return (
    <div className="h-12 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={rows}>
          <XAxis hide dataKey="x" />
          <YAxis hide />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
