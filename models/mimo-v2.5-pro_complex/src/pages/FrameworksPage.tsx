import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Shield, ChevronRight, Clock, Users } from "lucide-react";
import { useFrameworks, useControls, usePeople } from "../stores/entities-store";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Progress } from "../components/ui/Progress";
import { Avatar } from "../components/ui/Avatar";
import { StatusDot } from "../components/ui/StatusDot";
import { DataTable, type Column } from "../components/ui/DataTable";
import { ControlDetailDrawer } from "./controls/ControlDetailDrawer";
import { getStatusColor, type Control, type ControlStatus, type FrameworkKey } from "../types";
import { format } from "date-fns";

const statusLabels: Record<ControlStatus, string> = {
  not_started: "Not Started", in_progress: "In Progress", implemented: "Implemented", needs_review: "Needs Review", failing: "Failing",
};

export default function FrameworksPage() {
  const { key } = useParams<{ key: string }>();
  if (key) return <FrameworkDetail frameworkKey={key as FrameworkKey} />;
  return <FrameworksGrid />;
}

function FrameworksGrid() {
  const frameworksRecord = useFrameworks();
  const controlsRecord = useControls();
  const peopleRecord = usePeople();
  const navigate = useNavigate();

  const frameworks = useMemo(() => Object.values(frameworksRecord), [frameworksRecord]);
  const controls = useMemo(() => Object.values(controlsRecord), [controlsRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  const frameworkStats = useMemo(() => {
    return frameworks.map((fw) => {
      const fwControls = controls.filter((c) => c.frameworkRequirements.some((r) => r.frameworkKey === fw.key));
      const implemented = fwControls.filter((c) => c.status === "implemented").length;
      const total = fwControls.length;
      return { ...fw, total, implemented, percentage: total > 0 ? Math.round((implemented / total) * 100) : 0 };
    });
  }, [frameworks, controls]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Frameworks</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {frameworkStats.map((fw) => (
          <Card key={fw.id} className="cursor-pointer hover:border-[var(--border)] transition-colors" onClick={() => navigate(`/app/frameworks/${fw.key}`)}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[var(--bg-surface-2)] flex items-center justify-center"><Shield className="w-4 h-4 text-[var(--text-tertiary)]" /></div>
                <div><h3 className="text-sm font-semibold text-[var(--text-primary)]">{fw.name}</h3><p className="text-xs text-[var(--text-tertiary)]">v{fw.version}</p></div>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--text-tertiary)]" />
            </div>
            <div className="space-y-3">
              <div><div className="flex items-center justify-between mb-1"><span className="text-xs text-[var(--text-secondary)]">{fw.total} controls</span><span className="text-xs font-medium text-[var(--text-primary)]">{fw.percentage}%</span></div><Progress value={fw.percentage} /></div>
              <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]"><div className="flex items-center gap-1"><Clock className="w-3 h-3" /><span>Last: {format(new Date(fw.lastAssessmentDate), "MMM d, yyyy")}</span></div><div className="flex items-center gap-1"><Users className="w-3 h-3" /><span>{personMap[fw.owner] ?? "Unassigned"}</span></div></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function FrameworkDetail({ frameworkKey }: { frameworkKey: FrameworkKey }) {
  const frameworksRecord = useFrameworks();
  const controlsRecord = useControls();
  const peopleRecord = usePeople();
  const [drawerControlId, setDrawerControlId] = useState<string | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());

  const framework = useMemo(() => Object.values(frameworksRecord).find((fw) => fw.key === frameworkKey), [frameworksRecord, frameworkKey]);
  const controls = useMemo(() => Object.values(controlsRecord), [controlsRecord]);
  const people = useMemo(() => Object.values(peopleRecord), [peopleRecord]);

  const personMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of people) map[p.id] = p.name;
    return map;
  }, [people]);

  if (!framework) return <div className="p-6"><p className="text-sm text-[var(--text-secondary)]">Framework not found</p></div>;

  const fwControls = controls.filter((c) => c.frameworkRequirements.some((r) => r.frameworkKey === frameworkKey));
  const stats = {
    total: fwControls.length,
    implemented: fwControls.filter((c) => c.status === "implemented").length,
    inProgress: fwControls.filter((c) => c.status === "in_progress").length,
    needsReview: fwControls.filter((c) => c.status === "needs_review").length,
    failing: fwControls.filter((c) => c.status === "failing").length,
    notStarted: fwControls.filter((c) => c.status === "not_started").length,
  };

  const toggleSection = (sectionId: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  };

  const columns: Column<Control>[] = [
    { id: "id", header: "ID", accessor: (row) => <span className="font-mono text-xs text-[var(--text-secondary)]">{row.id}</span>, width: "120px" },
    { id: "name", header: "Name", accessor: (row) => <span className="font-medium text-[var(--text-primary)]">{row.name}</span> },
    { id: "status", header: "Status", accessor: (row) => <Badge variant={getStatusColor(row.status)}><StatusDot color={getStatusColor(row.status)} />{statusLabels[row.status]}</Badge>, width: "140px" },
    { id: "owner", header: "Owner", accessor: (row) => <div className="flex items-center gap-2"><Avatar name={personMap[row.ownerId] ?? "Unknown"} size="sm" /><span className="text-xs text-[var(--text-secondary)]">{personMap[row.ownerId] ?? "Unknown"}</span></div>, width: "140px" },
    { id: "evidence", header: "Evidence", accessor: (row) => <span className="tabular-nums text-xs">{row.evidenceIds.length}</span>, width: "80px" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div><h1 className="text-xl font-semibold text-[var(--text-primary)]">{framework.name}</h1><p className="text-sm text-[var(--text-tertiary)]">Version {framework.version}</p></div>
      <div className="grid grid-cols-6 gap-4">
        {[{ label: "Total", value: stats.total, color: "var(--text-primary)" }, { label: "Implemented", value: stats.implemented, color: "var(--success-fg)" }, { label: "In Progress", value: stats.inProgress, color: "var(--info-fg)" }, { label: "Needs Review", value: stats.needsReview, color: "var(--warning-fg)" }, { label: "Failing", value: stats.failing, color: "var(--danger-fg)" }, { label: "Not Started", value: stats.notStarted, color: "var(--text-tertiary)" }].map((stat) => (
          <Card key={stat.label}><p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em]">{stat.label}</p><p className="text-2xl font-semibold tabular-nums" style={{ color: stat.color }}>{stat.value}</p></Card>
        ))}
      </div>
      <div className="space-y-4">
        {framework.sections.map((section) => {
          const sectionControls = fwControls.filter((c) => c.frameworkRequirements.some((r) => r.frameworkKey === frameworkKey && r.sectionId === section.id));
          const isCollapsed = collapsedSections.has(section.id);
          return (
            <div key={section.id} className="border border-[var(--border-subtle)] rounded-[var(--radius-card)]">
              <button onClick={() => toggleSection(section.id)} className="flex items-center justify-between w-full px-4 py-3 text-left hover:bg-[var(--bg-surface-2)] transition-colors rounded-t-[var(--radius-card)]">
                <div><h3 className="text-sm font-semibold text-[var(--text-primary)]">{section.name}</h3><p className="text-xs text-[var(--text-tertiary)]">{section.description}</p></div>
                <div className="flex items-center gap-2"><span className="text-xs text-[var(--text-tertiary)]">{sectionControls.length} controls</span><ChevronRight className={`w-4 h-4 text-[var(--text-tertiary)] transition-transform ${isCollapsed ? "" : "rotate-90"}`} /></div>
              </button>
              {!isCollapsed && <div className="border-t border-[var(--border-subtle)]"><DataTable columns={columns} data={sectionControls} getRowId={(row) => row.id} onRowClick={(row) => setDrawerControlId(row.id)} /></div>}
            </div>
          );
        })}
      </div>
      <ControlDetailDrawer controlId={drawerControlId} onClose={() => setDrawerControlId(null)} />
    </div>
  );
}
