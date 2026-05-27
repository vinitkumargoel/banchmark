import { Line, LineChart } from "recharts";

type Props = { data: number[] };

export function Sparkline({ data }: Props) {
  return (
    <div className="h-10 w-24">
      <LineChart width={96} height={40} data={data.map((value, index) => ({ index, value }))}>
        <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={1.5} dot={false} isAnimationActive={false} />
      </LineChart>
    </div>
  );
}
