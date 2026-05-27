import { FileText, BarChart3, Shield, AlertTriangle, Building2, Activity } from 'lucide-react';

const reports = [
  { id: 'r1', name: 'Control Status by Framework', description: 'Overview of control implementation status across all frameworks', icon: Shield },
  { id: 'r2', name: 'Risk Register', description: 'Complete risk register with scores and treatment plans', icon: AlertTriangle },
  { id: 'r3', name: 'Evidence Status', description: 'Current state of evidence collection and upcoming expirations', icon: FileText },
  { id: 'r4', name: 'Vendor Risk Summary', description: 'Assessment of third-party vendor risk posture', icon: Building2 },
  { id: 'r5', name: 'Open Findings', description: 'All open audit findings with remediation status', icon: BarChart3 },
  { id: 'r6', name: 'Activity Audit', description: 'Complete activity log for compliance audit trail', icon: Activity },
];

export default function Reports() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Reports</h1>
      <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Standard compliance reports</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <div
              key={report.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-lg bg-[var(--bg-surface-2)] flex items-center justify-center">
                  <Icon className="h-5 w-5 text-[var(--text-secondary)]" />
                </div>
                <h3 className="text-[14px] font-medium text-[var(--text-primary)]">{report.name}</h3>
              </div>
              <p className="text-[13px] text-[var(--text-secondary)]">{report.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
