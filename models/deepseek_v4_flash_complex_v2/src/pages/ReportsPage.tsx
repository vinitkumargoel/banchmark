/* file: src/pages/ReportsPage.tsx */

import { useState } from 'react';
import { FileText, Printer } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Button } from '../components/ui/Button.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';

const reportList = [
  { id: 'control-status', label: 'Control status by framework', icon: FileText },
  { id: 'risk-register', label: 'Risk register', icon: FileText },
  { id: 'evidence-status', label: 'Evidence status', icon: FileText },
  { id: 'vendor-risk', label: 'Vendor risk summary', icon: FileText },
  { id: 'open-findings', label: 'Open findings', icon: FileText },
  { id: 'activity-audit', label: 'Activity audit', icon: FileText },
];

export default function ReportsPage() {
  const controls = useEntitiesStore((s) => s.controls);
  const frameworks = useEntitiesStore((s) => s.frameworks);
  const [activeReport, setActiveReport] = useState<string | null>(null);

  const frameworkBreakdown = frameworks.map((fw) => {
    const fwControls = controls.filter((c) => c.frameworkKey === fw.key);
    return {
      name: fw.name,
      total: fwControls.length,
      implemented: fwControls.filter((c) => c.status === 'implemented').length,
      failing: fwControls.filter((c) => c.status === 'failing').length,
    };
  });

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Reports</h1>

      {!activeReport ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {reportList.map((r) => {
            const Icon = r.icon;
            return (
              <Card
                key={r.id}
                className="cursor-pointer hover:border-[var(--border-strong)] transition-colors"
                onClick={() => setActiveReport(r.id)}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className="text-[var(--text-tertiary)]" />
                  <span className="text-[13px] font-medium text-[var(--text-primary)]">{r.label}</span>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="print-area">
          <div className="flex items-center justify-between mb-4 no-print">
            <Button variant="ghost" onClick={() => setActiveReport(null)}>← Back to reports</Button>
            <Button variant="secondary" onClick={() => window.print()}>
              <Printer size={14} /> Print / ⌘P
            </Button>
          </div>

          <Card>
            <h2 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
              {reportList.find((r) => r.id === activeReport)?.label}
            </h2>

            {activeReport === 'control-status' && (
              <div className="space-y-3">
                {frameworkBreakdown.map((fb) => (
                  <div key={fb.name} className="flex items-center gap-4 py-2 border-b border-[var(--border-subtle)]">
                    <span className="w-40 text-[13px] font-medium text-[var(--text-primary)]">{fb.name}</span>
                    <span className="text-[13px] text-[var(--text-secondary)] tabular-nums">Total: {fb.total}</span>
                    <Badge variant="success" size="sm">Implemented: {fb.implemented}</Badge>
                    <Badge variant="danger" size="sm">Failing: {fb.failing}</Badge>
                  </div>
                ))}
              </div>
            )}

            {activeReport === 'open-findings' && (
              <div className="text-[13px] text-[var(--text-secondary)]">
                {controls.filter((c) => c.status === 'failing').length} failing controls require attention.
              </div>
            )}

            {activeReport === 'evidence-status' && (
              <div className="text-[13px] text-[var(--text-secondary)]">
                Evidence compliance summary report.
              </div>
            )}

            {(activeReport === 'risk-register' || activeReport === 'vendor-risk' || activeReport === 'activity-audit') && (
              <div className="text-[13px] text-[var(--text-secondary)]">
                {reportList.find((r) => r.id === activeReport)?.label} — printable report view.
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}