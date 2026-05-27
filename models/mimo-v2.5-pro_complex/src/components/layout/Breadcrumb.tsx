import { useLocation, Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const routeLabels: Record<string, string> = {
  app: "Overview",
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
  help: "Help",
  new: "New",
};

export function Breadcrumb() {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  if (pathSegments.length === 0 || (pathSegments.length === 1 && pathSegments[0] === "app")) {
    return (
      <nav aria-label="Breadcrumb" className="flex items-center">
        <span className="text-sm font-medium text-[var(--text-primary)]">Overview</span>
      </nav>
    );
  }

  const crumbs = pathSegments.map((segment, i) => {
    const path = "/" + pathSegments.slice(0, i + 1).join("/");
    const label = routeLabels[segment] ?? segment.toUpperCase();
    const isLast = i === pathSegments.length - 1;

    return { path, label, isLast };
  });

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 min-w-0">
      {crumbs.map((crumb) => (
        <span key={crumb.path} className="flex items-center gap-1 min-w-0">
          {!crumb.isLast && (
            <>
              <Link
                to={crumb.path}
                className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors truncate"
              >
                {crumb.label}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0" />
            </>
          )}
          {crumb.isLast && (
            <span className="text-sm font-medium text-[var(--text-primary)] truncate">
              {crumb.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
