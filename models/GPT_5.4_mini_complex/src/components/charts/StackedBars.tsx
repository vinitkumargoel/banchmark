import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function StackedBars({ data }: { data: { name: string; implemented: number; inProgress: number; failing: number }[] }): JSX.Element {
  return <div className="h-72 w-full"><ResponsiveContainer><BarChart layout="vertical" data={data} margin={{ top: 8, right: 12, bottom: 8, left: 12 }}><CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" /><XAxis type="number" stroke="var(--text-tertiary)" /><YAxis dataKey="name" type="category" stroke="var(--text-tertiary)" width={120} /><Tooltip /><Bar dataKey="implemented" stackId="a" fill="var(--success-fg)" /><Bar dataKey="inProgress" stackId="a" fill="var(--info-fg)" /><Bar dataKey="failing" stackId="a" fill="var(--danger-fg)" /></BarChart></ResponsiveContainer></div>;
}
