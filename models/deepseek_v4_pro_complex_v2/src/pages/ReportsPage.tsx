// file: src/pages/ReportsPage.tsx
import { FileText, Download } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

const reports = [
  { name: "Control Health Summary", desc: "Status breakdown across all controls with trend data", period: "Current quarter" },
  { name: "Risk Register Export", desc: "Full risk register with scores, treatment plans, and owners", period: "Current" },
  { name: "Evidence Collection Report", desc: "Evidence status, expiration timeline, and coverage gaps", period: "Last 30 days" },
  { name: "Vendor Risk Assessment", desc: "All vendor tiers, questionnaire completion, and contract status", period: "Current" },
  { name: "Audit Readiness Dashboard", desc: "Framework-by-framework readiness with gap analysis", period: "Current" },
  { name: "Incident Summary", desc: "Incidents by severity, MTTR trends, and post-mortem status", period: "Last quarter" },
];

export default function ReportsPage() {
  return (
    <div className="p-6">
      <h1 className="text-[24px] font-semibold text-text-primary mb-6">Reports</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((r) => (
          <Card key={r.name} className="hover:border-border transition-colors">
            <div className="flex items-start gap-3">
              <FileText className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-[14px] font-semibold text-text-primary">{r.name}</h3>
                <p className="text-[12px] text-text-secondary mt-1">{r.desc}</p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border-subtle">
                  <Badge variant="default" className="text-[10px]">{r.period}</Badge>
                  <Button size="sm" variant="ghost"><Download className="h-3.5 w-3.5" /></Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
