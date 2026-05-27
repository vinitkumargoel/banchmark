import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";

export function Sparkline({ data, stroke = "var(--accent)" }: { data: { value: number }[]; stroke?: string }): JSX.Element {
  return <div className="h-10 w-full"><ResponsiveContainer><LineChart data={data}><Tooltip content={() => null} /><Line type="monotone" dataKey="value" stroke={stroke} strokeWidth={1.5} dot={false} /></LineChart></ResponsiveContainer></div>;
}
