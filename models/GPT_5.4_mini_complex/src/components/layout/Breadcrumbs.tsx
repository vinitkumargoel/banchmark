import { useEntitiesStore, selectControlById, selectRiskById, selectVendorById, selectAuditById, selectPolicyById, selectTrainingById, selectPersonById } from "@/stores/useEntitiesStore";
import { useLocation } from "react-router-dom";
import { FrameworkKey } from "@/types";
import { frameworkMeta } from "@/data/shared";

const labels: Record<string, string> = {
  overview: "Overview",
  frameworks: "Frameworks",
  controls: "Controls",
  evidence: "Evidence",
  risks: "Risks",
  vendors: "Vendors",
  audits: "Audits",
  incidents: "Incidents",
  policies: "Policies",
  trainings: "Trainings",
  tasks: "Tasks",
  people: "People",
  reports: "Reports",
  settings: "Settings",
};

export function Breadcrumbs(): JSX.Element {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);
  const control = useEntitiesStore(selectControlById(segments[2] ?? ""));
  const risk = useEntitiesStore(selectRiskById(segments[2] ?? ""));
  const vendor = useEntitiesStore(selectVendorById(segments[2] ?? ""));
  const audit = useEntitiesStore(selectAuditById(segments[2] ?? ""));
  const policy = useEntitiesStore(selectPolicyById(segments[2] ?? ""));
  const training = useEntitiesStore(selectTrainingById(segments[2] ?? ""));
  const person = useEntitiesStore(selectPersonById(segments[2] ?? ""));
  const dynamic = control?.id ?? risk?.id ?? vendor?.id ?? audit?.id ?? policy?.id ?? training?.id ?? person?.name ?? "";
  const second = segments[1] ? labels[segments[1]] ?? segments[1] : "";
  const third = segments[2] ? frameworkMeta[segments[2] as FrameworkKey]?.name ?? control?.name ?? risk?.title ?? vendor?.name ?? audit?.name ?? policy?.title ?? training?.title ?? person?.name ?? segments[2] : "";
  const fourth = control?.name ?? risk?.title ?? "";
  const parts = [segments.length > 1 ? "Workspace" : "", second, third, fourth, dynamic].filter(Boolean);
  return <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">{parts.map((part, index) => <span key={`${part}-${index}`} className="flex items-center gap-2">{index > 0 ? <span className="text-[var(--text-tertiary)]">/</span> : null}<span className={index === parts.length - 1 ? "text-[var(--text-primary)]" : ""}>{part}</span></span>)}</nav>;
}
