// file: src/components/layout/SidebarContent.tsx
import { NavLink, useNavigate } from "react-router-dom";
import { ChevronsUpDown, LogOut, User, Building2 } from "lucide-react";
import { WORKSPACE_NAV, ADMIN_NAV, WORKSPACE_NAME, type NavItem } from "@/lib/nav";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { selectOpenMyTasks } from "@/stores/selectors";
import { deterministicColor, initials } from "@/lib/color";
import { Avatar, Menu, Tooltip, type MenuEntry } from "@/components/ui";
import { useToast } from "@/stores/toastStore";
import { cn } from "@/lib/cn";

function Row({ item, collapsed, badge, onNavigate }: { item: NavItem; collapsed: boolean; badge?: number | undefined; onNavigate?: (() => void) | undefined }) {
  const Icon = item.icon;
  const link = (
    <NavLink
      to={item.to}
      end={item.end ?? false}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex h-8 items-center gap-2.5 rounded-control px-2 text-[13px] font-medium transition-colors",
          collapsed && "justify-center px-0",
          isActive ? "bg-surface-2 text-primary" : "text-secondary hover:bg-surface-2 hover:text-primary",
        )
      }
    >
      <Icon className="size-4 shrink-0" aria-hidden />
      {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
      {!collapsed && badge !== undefined && badge > 0 && (
        <span className="tnum rounded-chip bg-accent px-1.5 text-[11px] font-semibold text-accent-fg">{badge}</span>
      )}
    </NavLink>
  );
  return collapsed ? <Tooltip content={item.label} placement="bottom">{link}</Tooltip> : link;
}

export function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const navigate = useNavigate();
  const toast = useToast();
  const me = useEntitiesStore((s) => s.people.find((p) => p.id === s.currentUserId));
  const myOpen = useEntitiesStore((s) => selectOpenMyTasks(s.tasks, s.currentUserId).length);

  const userMenu: MenuEntry[] = [
    { id: "profile", label: "Profile", icon: <User className="size-4" />, onSelect: () => navigate("/app/settings") },
    { id: "switch", label: "Switch workspace", icon: <Building2 className="size-4" />, onSelect: () => toast.info("Single workspace", "Only Helix Demo, Inc. exists in this demo.") },
    { id: "d1", divider: true },
    { id: "signout", label: "Sign out", icon: <LogOut className="size-4" />, danger: true, onSelect: () => navigate("/") },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className={cn("flex items-center gap-2 px-3 py-3", collapsed && "justify-center px-0")}>
        <span className="grid size-6 shrink-0 place-items-center rounded-[6px] text-[11px] font-bold text-white" style={{ backgroundColor: deterministicColor(WORKSPACE_NAME) }}>
          {initials(WORKSPACE_NAME)}
        </span>
        {!collapsed && (
          <>
            <span className="flex-1 truncate text-[13px] font-semibold text-primary">{WORKSPACE_NAME}</span>
            <ChevronsUpDown className="size-3.5 text-tertiary" aria-hidden />
          </>
        )}
      </div>

      <nav className="min-h-0 flex-1 space-y-4 overflow-y-auto px-2 py-2">
        <div className="space-y-0.5">
          {!collapsed && <p className="overline px-2 pb-1 text-tertiary">Workspace</p>}
          {WORKSPACE_NAV.map((item) => (
            <Row key={item.key} item={item} collapsed={collapsed} onNavigate={onNavigate} badge={item.badge === "tasks" ? myOpen : undefined} />
          ))}
        </div>
        <div className="space-y-0.5">
          {!collapsed && <p className="overline px-2 pb-1 text-tertiary">Admin</p>}
          {ADMIN_NAV.map((item) => (
            <Row key={item.key} item={item} collapsed={collapsed} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>

      <div className="space-y-2 border-t border-subtle p-2">
        {!collapsed && (
          <div className="rounded-control border border-subtle bg-surface-2 p-2.5">
            <p className="text-[12px] font-medium text-primary">Scale plan</p>
            <p className="tnum mt-0.5 text-[11px] text-tertiary">11,420 / 15,000 evidence items</p>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-surface">
              <div className="h-full rounded-full bg-accent" style={{ width: "76%" }} />
            </div>
          </div>
        )}
        <Menu
          placement="top-start"
          label="User menu"
          anchorClassName="w-full"
          items={userMenu}
          anchor={
            <button type="button" className={cn("flex w-full items-center gap-2 rounded-control p-1.5 text-left hover:bg-surface-2", collapsed && "justify-center")}>
              <Avatar name={me?.name ?? "User"} size="sm" decorative />
              {!collapsed && me && (
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-primary">{me.name}</span>
                  <span className="block truncate text-[11px] text-tertiary">{me.title}</span>
                </span>
              )}
              {!collapsed && <ChevronsUpDown className="size-3.5 text-tertiary" aria-hidden />}
            </button>
          }
        />
      </div>
    </div>
  );
}
