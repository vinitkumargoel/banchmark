import { FileText, Shield, AlertTriangle, Building2, ClipboardCheck, Activity } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

const reports = [
  { id: "control-status", name: "Control Status by Framework", description: "Overview of control implementation status across all frameworks", icon: Shield, category: "Controls" },
  { id: "risk-register", name: "Risk Register", description: "Complete risk register with likelihood, impact, and treatment status", icon: AlertTriangle, category: "Risks" },
  { id: "evidence-status", name: "Evidence Status", description: "Evidence collection status, expiring items, and coverage gaps", icon: FileText, category: "Evidence" },
  { id: "vendor-risk", name: "Vendor Risk Summary", description: "Vendor risk tiering, questionnaire completion, and contract status", icon: Building2, category: "Vendors" },
  { id: "open-findings", name: "Open Findings", description: "All open audit findings with severity, remediation status, and due dates", icon: ClipboardCheck, category: "Audits" },
  { id: "activity-audit", name: "Activity Audit Trail", description: "Comprehensive activity log across all entities with user attribution", icon: Activity, category: "Activity" },
];

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Reports</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        Generate and export compliance reports. Click a report to view and print.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <Card
              key={report.id}
              className="hover:border-[var(--border)] transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-surface-2)] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[var(--text-tertiary)]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">
                    {report.name}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mb-2">
                    {report.description}
                  </p>
                  <Badge variant="outline">{report.category}</Badge>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
