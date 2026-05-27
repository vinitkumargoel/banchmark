import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { Card, Button } from "../../components/ui";
import { useEntitiesStore } from "../../stores/entities";

const reports = ["Control status by framework", "Risk register", "Evidence status", "Vendor risk summary", "Open findings", "Activity audit"];

export default function ReportsPage() {
  const [report, setReport] = useState(reports[0] ?? "");
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls).slice(0, 20)));
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks).slice(0, 20)));
  return <div className="page"><div className="flex items-center justify-between"><h1 className="page-title">Reports</h1><Button onClick={() => window.print()}>Print</Button></div><div className="grid gap-3 lg:grid-cols-[280px_1fr]"><Card className="no-print grid gap-1">{reports.map((item) => <button key={item} type="button" onClick={() => setReport(item)} className={`rounded p-2 text-left ${item === report ? "bg-[var(--bg-surface-2)]" : ""}`}>{item}</button>)}</Card><Card><h2 className="text-2xl font-semibold">{report}</h2><p className="print-only">Generated from HelixGRC evidence and activity records.</p><table className="mt-4 w-full text-sm"><tbody>{report.includes("Risk") ? risks.map((risk) => <tr key={risk.id}><td>{risk.id}</td><td>{risk.title}</td><td>{risk.residualScore}</td></tr>) : controls.map((control) => <tr key={control.id}><td>{control.id}</td><td>{control.name}</td><td>{control.status}</td></tr>)}</tbody></table></Card></div></div>;
}
