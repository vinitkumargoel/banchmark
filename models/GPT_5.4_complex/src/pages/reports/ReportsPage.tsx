import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";

const reports = [
  "Control status by framework",
  "Risk register",
  "Evidence status",
  "Vendor risk summary",
  "Open findings",
  "Activity audit",
];

export default function ReportsPage() {
  return (
    <div className="page-shell grid gap-4 print-expand">
      <DevRouteCrash />
      <PageHeader title="Reports" description="Printable outputs for board updates, auditors, and internal reviews." />
      <div className="grid gap-4 xl:grid-cols-[0.4fr_1fr]">
        <Card className="grid gap-2">
          {reports.map((report) => (
            <button key={report} type="button" className="rounded-[var(--radius-control)] px-3 py-2 text-left text-sm hover:bg-[var(--bg-surface-2)]">{report}</button>
          ))}
        </Card>
        <Card className="print-expand">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="title-section">Control status by framework</div>
              <div className="text-sm text-[var(--text-secondary)]">Generated for the current demo workspace.</div>
            </div>
            <Button tone="secondary" onClick={() => window.print()}>Print</Button>
          </div>
          <table className="w-full border-collapse text-sm">
            <thead><tr className="border-b border-[var(--border-subtle)] text-left"><th className="py-2">Framework</th><th>Implemented</th><th>Needs review</th><th>Failing</th></tr></thead>
            <tbody>
              {["SOC 2", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS"].map((item, index) => (
                <tr key={item} className="border-b border-[var(--border-subtle)]"><td className="py-2">{item}</td><td>{34 + index * 5}</td><td>{5 + index}</td><td>{2 + (index % 3)}</td></tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
