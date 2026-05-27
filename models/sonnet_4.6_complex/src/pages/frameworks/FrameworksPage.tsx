import { Link } from "react-router-dom";
import { CheckCircle, AlertCircle, Clock, XCircle } from "lucide-react";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { FRAMEWORKS } from "../../data/frameworks";
import { Card, CardBody } from "../../components/ui/Card";
import { Progress } from "../../components/ui/Progress";
import type { FrameworkKey, ControlStatus } from "../../types";

const FRAMEWORK_ICONS: Record<FrameworkKey, string> = {
  soc2: "S2",
  iso27001: "ISO",
  hipaa: "HI",
  gdpr: "GD",
  pci_dss: "PCI",
};

const FRAMEWORK_COLORS: Record<FrameworkKey, string> = {
  soc2: "bg-[var(--info-bg)] text-[var(--info-fg)]",
  iso27001: "bg-[var(--success-bg)] text-[var(--success-fg)]",
  hipaa: "bg-[var(--warning-bg)] text-[var(--warning-fg)]",
  gdpr: "bg-purple-50 text-purple-700",
  pci_dss: "bg-[var(--danger-bg)] text-[var(--danger-fg)]",
};

export default function FrameworksPage() {
  const { controls } = useEntitiesStore();

  function getStats(key: FrameworkKey) {
    const fw = controls.filter((c) => c.frameworks.includes(key));
    const total = fw.length;
    const byStatus = (["implemented","in_progress","needs_review","failing","not_started"] as ControlStatus[]).reduce(
      (acc, s) => ({ ...acc, [s]: fw.filter((c) => c.status === s).length }),
      {} as Record<ControlStatus, number>
    );
    const implemented = byStatus["implemented"] ?? 0;
    return { total, implemented, byStatus, pct: total > 0 ? Math.round((implemented / total) * 100) : 0 };
  }

  return (
    <div className="p-6 max-w-[1200px] mx-auto">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">Frameworks</h1>
        <p className="text-sm text-[var(--text-tertiary)] mt-0.5">Compliance framework coverage and control mapping</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {FRAMEWORKS.map((fw) => {
          const stats = getStats(fw.key as FrameworkKey);
          return (
            <Card key={fw.key} noPadding>
              <Link
                to={`/app/frameworks/${fw.key}`}
                className="block"
              >
                <CardBody className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className={clsx(
                      "w-10 h-10 rounded-[6px] flex items-center justify-center text-xs font-bold shrink-0",
                      FRAMEWORK_COLORS[fw.key as FrameworkKey]
                    )}>
                      {FRAMEWORK_ICONS[fw.key as FrameworkKey]}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-sm font-semibold text-[var(--text-primary)]">{fw.name}</h2>
                      <p className="text-xs text-[var(--text-tertiary)] mt-0.5">v{fw.version}</p>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{fw.description}</p>

                  <Progress
                    value={stats.pct}
                    showValue
                    label={`${stats.implemented} / ${stats.total} controls implemented`}
                    variant={
                      stats.pct >= 80 ? "success" :
                      stats.pct >= 60 ? "default" :
                      stats.pct >= 40 ? "warning" : "danger"
                    }
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <Stat icon={CheckCircle} label="Implemented" value={stats.byStatus["implemented"] ?? 0} className="text-[var(--success-fg)]" />
                    <Stat icon={Clock} label="In Progress" value={(stats.byStatus["in_progress"] ?? 0) + (stats.byStatus["needs_review"] ?? 0)} className="text-[var(--warning-fg)]" />
                    <Stat icon={AlertCircle} label="Not Started" value={stats.byStatus["not_started"] ?? 0} className="text-[var(--text-tertiary)]" />
                    <Stat icon={XCircle} label="Failing" value={stats.byStatus["failing"] ?? 0} className="text-[var(--danger-fg)]" />
                  </div>
                </CardBody>
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, className }: { icon: React.ElementType; label: string; value: number; className?: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon size={12} className={clsx("shrink-0", className)} />
      <span className="text-xs text-[var(--text-tertiary)]">{label}</span>
      <span className="text-xs font-medium text-[var(--text-primary)] ml-auto">{value}</span>
    </div>
  );
}
