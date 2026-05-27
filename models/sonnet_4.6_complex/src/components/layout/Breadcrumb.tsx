import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const SEGMENT_LABELS: Record<string, string> = {
  app: "App",
  overview: "Overview",
  controls: "Controls",
  frameworks: "Frameworks",
  evidence: "Evidence",
  risks: "Risks",
  vendors: "Vendors",
  audits: "Audits",
  incidents: "Incidents",
  policies: "Policies",
  tasks: "Tasks",
  people: "People",
  trainings: "Trainings",
  reports: "Reports",
  settings: "Settings",
  new: "New",
};

function segmentLabel(seg: string): string {
  return SEGMENT_LABELS[seg] ?? seg.split("-").map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(" ");
}

export function Breadcrumb() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((seg, i) => {
    const path = "/" + segments.slice(0, i + 1).join("/");
    const isLast = i === segments.length - 1;
    const label = segmentLabel(seg);

    return { seg, path, isLast, label };
  });

  // Skip the "app" segment from display
  const displayCrumbs = crumbs.filter((c) => c.seg !== "app");

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm">
      {displayCrumbs.map((crumb, i) => (
        <span key={crumb.path} className="flex items-center gap-1">
          {i > 0 && <ChevronRight size={12} className="text-[var(--text-tertiary)]" />}
          {crumb.isLast ? (
            <span className="font-medium text-[var(--text-primary)]">{crumb.label}</span>
          ) : (
            <Link
              to={crumb.path}
              className="text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"
            >
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
