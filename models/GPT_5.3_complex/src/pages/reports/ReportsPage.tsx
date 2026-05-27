import { Link } from "react-router-dom";
import { Card } from "../../components/ui";

const reports = [
  { slug: "control-status-by-framework", title: "Control status by framework" },
  { slug: "risk-register", title: "Risk register" },
  { slug: "evidence-status", title: "Evidence status" },
  { slug: "vendor-risk-summary", title: "Vendor risk summary" },
  { slug: "open-findings", title: "Open findings" },
  { slug: "activity-audit", title: "Activity audit" }
];

export function ReportsPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Reports</h1>
      <div className="grid gap-3">
        {reports.map((report) => (
          <Link key={report.slug} to={`/app/reports/${report.slug}`}>
            <Card className="hover:border-[var(--border-strong)]">
              <div className="font-semibold">{report.title}</div>
              <div className="text-sm text-[var(--text-secondary)]">Printable compliance report view</div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
