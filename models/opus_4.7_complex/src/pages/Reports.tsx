// file: src/pages/Reports.tsx
import { useState } from "react";
import { ArrowLeft, Printer, FileBarChart } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { selectControlsByFramework } from "@/stores/selectors";
import { FRAMEWORK_LABEL } from "@/lib/frameworkMeta";
import { formatDate, formatDateTime, currency } from "@/lib/format";

const REPORTS = [
  { id: "control-status", title: "Control status by framework", desc: "Implementation status of every control, grouped by framework." },
  { id: "risk-register", title: "Risk register", desc: "All risks with likelihood, impact, scores and treatment." },
  { id: "evidence-status", title: "Evidence status", desc: "Evidence freshness across collection types." },
  { id: "vendor-risk", title: "Vendor risk summary", desc: "Tiering, spend and questionnaire completion per vendor." },
  { id: "open-findings", title: "Open findings", desc: "Outstanding findings across all active audits." },
  { id: "activity-audit", title: "Activity audit", desc: "Chronological log of recent program activity." },
];

type Store = ReturnType<typeof useEntitiesStore.getState>;

function buildReport(id: string, s: Store, names: Map<string, string>): { headers: string[]; rows: Array<Array<string | number>> } {
  switch (id) {
    case "control-status":
      return { headers: ["Framework", "Total", "Implemented", "In progress", "Needs review", "Failing", "Not started"], rows: s.frameworks.map((f) => { const fc = selectControlsByFramework(s.controls, f.key); const c = (st: string) => fc.filter((x) => x.status === st).length; return [FRAMEWORK_LABEL[f.key].short, fc.length, c("implemented"), c("in_progress"), c("needs_review"), c("failing"), c("not_started")]; }) };
    case "risk-register":
      return { headers: ["ID", "Title", "Owner", "L", "I", "Inherent", "Residual", "Status"], rows: s.risks.map((r) => [r.code, r.title, names.get(r.ownerId) ?? "", r.likelihood, r.impact, r.inherentScore, r.residualScore, r.status]) };
    case "evidence-status":
      return { headers: ["Status", "Count"], rows: (["current", "expiring_soon", "expired", "missing"] as const).map((st) => [st.replace("_", " "), s.evidence.filter((e) => e.status === st).length]) };
    case "vendor-risk":
      return { headers: ["Vendor", "Category", "Tier", "Monthly spend", "Questionnaire"], rows: s.vendors.map((v) => [v.name, v.category, v.tier, currency(v.monthlySpend), `${v.questionnaireCompletion}%`]) };
    case "open-findings":
      return { headers: ["Audit", "Finding", "Severity", "Control", "Status", "Due"], rows: s.audits.flatMap((a) => a.findings.filter((f) => f.status === "open" || f.status === "in_remediation").map((f) => [a.name, f.code, f.severity, s.controls.find((c) => c.id === f.controlId)?.code ?? "", f.status.replace("_", " "), formatDate(f.remediationDue)])) };
    default:
      return { headers: ["Actor", "Action", "Entity", "When"], rows: s.activity.slice(0, 40).map((e) => [names.get(e.actorId) ?? "System", e.summary, e.entityLabel, formatDate(e.at)]) };
  }
}

export default function Reports() {
  const store = useEntitiesStore();
  const peopleMap = usePeopleMap();
  const names = new Map([...peopleMap].map(([id, p]) => [id, p.name]));
  const [selected, setSelected] = useState<string | null>(null);
  const report = REPORTS.find((r) => r.id === selected);

  if (report) {
    const { headers, rows } = buildReport(report.id, store, names);
    return (
      <div className="print-full p-4 sm:p-6">
        <div data-print="hide" className="mb-4 flex items-center justify-between">
          <button type="button" onClick={() => setSelected(null)} className="inline-flex items-center gap-1.5 text-[13px] text-secondary hover:text-primary"><ArrowLeft className="size-4" /> Back to reports</button>
          <button type="button" onClick={() => window.print()} className="inline-flex h-8 items-center gap-1.5 rounded-control bg-accent px-3 text-[13px] font-medium text-accent-fg"><Printer className="size-3.5" /> Print</button>
        </div>
        <h1 className="text-[22px] font-semibold text-primary">{report.title}</h1>
        <p className="mt-0.5 text-[13px] text-tertiary">Helix Demo, Inc. · generated {formatDateTime(new Date().toISOString())}</p>
        <div data-print="expand" className="mt-4 overflow-x-auto rounded-card border border-subtle">
          <table className="w-full border-collapse text-[13px]">
            <thead><tr className="border-b border-subtle bg-surface-2/60">{headers.map((h) => <th key={h} className="overline px-3 py-2 text-left font-medium text-tertiary">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-subtle last:border-0">
                  {row.map((cell, j) => <td key={j} className="px-3 py-1.5 text-secondary">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Reports" description="Standard reports, ready to export and print" />
      <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {REPORTS.map((r) => (
          <button key={r.id} type="button" onClick={() => setSelected(r.id)} className="text-left">
            <Card padded className="h-full transition-colors hover:border-strong">
              <span className="grid size-9 place-items-center rounded-control bg-surface-2 text-secondary"><FileBarChart className="size-5" aria-hidden /></span>
              <p className="mt-3 text-[14px] font-semibold text-primary">{r.title}</p>
              <p className="mt-1 text-[12px] text-secondary">{r.desc}</p>
            </Card>
          </button>
        ))}
      </div>
    </div>
  );
}
