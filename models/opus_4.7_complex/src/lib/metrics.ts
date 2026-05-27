// file: src/lib/metrics.ts
import { mulberry32 } from "@/data/seed";
import { hashString } from "@/lib/color";
import { daysUntil } from "@/lib/format";
import { riskScore } from "@/lib/risk";
import type { Dataset } from "@/data/dataset";

export interface Kpi {
  key: string;
  label: string;
  value: number;
  delta: number;
  /** When true, a negative delta is a good outcome (rendered green). */
  lowerIsBetter: boolean;
  spark: number[];
  href: string;
}

/** Deterministic 30-point trend ending at `end`. */
function spark(key: string, end: number): number[] {
  const rng = mulberry32(hashString(key));
  let v = Math.max(0, end * (0.7 + rng() * 0.5));
  const out: number[] = [];
  for (let i = 0; i < 30; i++) {
    v += (rng() - 0.45) * Math.max(1, end * 0.12);
    out.push(Math.max(0, Math.round(v)));
  }
  out[29] = end;
  return out;
}
const delta = (key: string): number => Math.round(mulberry32(hashString(key + "δ"))() * 30 - 14);

type KpiInput = Pick<Dataset, "audits" | "controls" | "evidence" | "risks" | "vendors" | "tasks" | "incidents">;

export function computeKpis(d: KpiInput): Kpi[] {
  const openFindings = d.audits.reduce((n, a) => n + a.findings.filter((f) => f.status === "open" || f.status === "in_remediation").length, 0);
  const failing = d.controls.filter((c) => c.status === "failing").length;
  const expiring = d.evidence.filter((e) => e.nextDue && daysUntil(e.nextDue) >= 0 && daysUntil(e.nextDue) <= 30).length;
  const openHighRisks = d.risks.filter((r) => r.status !== "closed" && riskScore(r.likelihood, r.impact) >= 9).length;
  const vendorsDue = d.vendors.filter((v) => daysUntil(v.contractEnd) <= 30).length;
  const slaBreaches = d.tasks.filter((t) => t.state !== "done" && daysUntil(t.dueDate) < 0).length;
  const activeIncidents = d.incidents.filter((i) => i.state !== "resolved" && i.state !== "closed").length;

  const defs: Array<[string, string, number, boolean, string]> = [
    ["findings", "Open findings", openFindings, true, "/app/audits"],
    ["failing", "Controls failing", failing, true, "/app/controls?status=failing"],
    ["expiring", "Evidence expiring (30d)", expiring, true, "/app/evidence?status=expiring_soon"],
    ["risks", "Open risks (high+)", openHighRisks, true, "/app/risks?severity=critical,high"],
    ["vendors", "Vendors due for review", vendorsDue, false, "/app/vendors"],
    ["sla", "SLA breaches", slaBreaches, true, "/app/tasks?due=overdue"],
    ["incidents", "Active incidents", activeIncidents, true, "/app/incidents"],
  ];
  return defs.map(([key, label, value, lowerIsBetter, href]) => ({ key, label, value, lowerIsBetter, href, delta: delta(key), spark: spark(key, value) }));
}
