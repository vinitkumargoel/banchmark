// file: src/components/layout/Breadcrumbs.tsx
import { Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { ALL_NAV } from "@/lib/nav";
import { useEntitiesStore } from "@/stores/entitiesStore";

interface Crumb {
  label: string;
  to?: string;
}

function useCrumbs(): Crumb[] {
  const { pathname } = useLocation();
  const store = useEntitiesStore();
  const parts = pathname.split("/").filter(Boolean); // ["app", ...]
  if (parts.length <= 1) return [{ label: "Overview" }];
  const section = parts[1]!;
  const navItem = ALL_NAV.find((n) => n.to === `/app/${section}`);
  const crumbs: Crumb[] = [{ label: navItem?.label ?? section, to: `/app/${section}` }];
  const detailId = parts[2];
  if (!detailId) return crumbs;

  let label = detailId;
  if (section === "frameworks") label = store.frameworks.find((f) => f.key === detailId)?.name ?? detailId;
  else if (section === "vendors") label = store.vendors.find((v) => v.id === detailId)?.name ?? detailId;
  else if (section === "audits") label = store.audits.find((a) => a.id === detailId)?.name ?? detailId;
  else if (section === "incidents") label = store.incidents.find((i) => i.id === detailId)?.title ?? detailId;
  else if (section === "settings") label = detailId.charAt(0).toUpperCase() + detailId.slice(1);
  crumbs.push({ label });
  return crumbs;
}

export function Breadcrumbs() {
  const crumbs = useCrumbs();
  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1 text-[13px]">
      {crumbs.map((c, i) => {
        const last = i === crumbs.length - 1;
        return (
          <Fragment key={`${c.label}-${i}`}>
            {i > 0 && <ChevronRight className="size-3.5 shrink-0 text-tertiary" aria-hidden />}
            {c.to && !last ? (
              <Link to={c.to} className="truncate text-secondary hover:text-primary">{c.label}</Link>
            ) : (
              <span className={last ? "truncate font-medium text-primary" : "truncate text-secondary"} aria-current={last ? "page" : undefined}>
                {c.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
