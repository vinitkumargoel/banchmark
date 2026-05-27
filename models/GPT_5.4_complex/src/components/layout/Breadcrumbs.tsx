import { Link, useLocation, useParams } from "react-router-dom";
import { useEntitiesStore } from "@/stores/entities-store";

export function Breadcrumbs() {
  const location = useLocation();
  const params = useParams();
  const frameworks = useEntitiesStore((state) => state.frameworks);
  const vendors = useEntitiesStore((state) => state.vendors);
  const audits = useEntitiesStore((state) => state.audits);
  const incidents = useEntitiesStore((state) => state.incidents);

  const parts = location.pathname.split("/").filter(Boolean);
  const labels = parts.map((part, index) => {
    const href = `/${parts.slice(0, index + 1).join("/")}`;
    if (part === "app") return { href, label: "Overview" };
    if (part === params.key) {
      const item = Object.values(frameworks).find((framework) => framework.key === part);
      return { href, label: item?.name ?? part.toUpperCase() };
    }
    if (part === params.id) {
      const label =
        vendors[part]?.name ??
        audits[part]?.name ??
        incidents[part]?.title ??
        part;
      return { href, label };
    }
    return { href, label: part.charAt(0).toUpperCase() + part.slice(1) };
  });

  return (
    <nav className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
      {labels.map((item, index) => (
        <span key={item.href} className="flex items-center gap-2">
          {index > 0 ? <span>/</span> : null}
          <Link to={item.href}>{item.label}</Link>
        </span>
      ))}
    </nav>
  );
}
