import { Card } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";

const reports = ["Control status by framework", "Risk register", "Evidence status", "Vendor risk summary", "Open findings", "Activity audit"];

export function ReportsPage(): JSX.Element {
  return <PageFrame title="Reports"><div className="grid gap-3 md:grid-cols-2">{reports.map((report) => <Card key={report} className="p-[var(--card-pad)]">{report}</Card>)}</div></PageFrame>;
}
