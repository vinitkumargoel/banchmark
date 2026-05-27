import { ChevronLeft, ChevronsUpDown } from "lucide-react";
import { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { adminNav, workspaceNav } from "@/components/layout/nav";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { IconButton } from "@/components/ui/IconButton";
import { Tooltip } from "@/components/ui/Tooltip";
import { cn } from "@/lib/cn";
import { useEntitiesStore } from "@/stores/entities-store";
import { selectCurrentUser } from "@/stores/entities-selectors";
import { useUiStore } from "@/stores/ui-store";

export function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const currentUser = useEntitiesStore(selectCurrentUser);
  const tasks = useEntitiesStore((state) => state.tasks);
  const myTasks = useMemo(
    () =>
      Object.values(tasks).filter(
        (task) => task.assigneeId === currentUser?.id,
      ),
    [currentUser?.id, tasks],
  );
  const navWidth = collapsed ? "var(--sidebar-width-collapsed)" : "var(--sidebar-width)";

  return (
    <>
      {mobileOpen ? <button type="button" className="fixed inset-0 z-30 bg-[var(--bg-overlay)] lg:hidden" onClick={onClose} /> : null}
      <aside
        data-print-hidden="true"
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[width,transform] duration-180 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
        style={{ width: navWidth }}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] p-3">
          <button type="button" className="flex items-center gap-3">
            <span className="inline-flex size-6 items-center justify-center rounded-md bg-[var(--accent)] text-xs font-semibold text-[var(--accent-fg)]">
              H
            </span>
            {!collapsed ? (
              <span>
                <span className="block text-sm font-semibold">Helix Demo, Inc.</span>
                <span className="block text-xs text-[var(--text-tertiary)]">Workspace</span>
              </span>
            ) : null}
            {!collapsed ? <ChevronsUpDown className="size-4 text-[var(--text-tertiary)]" /> : null}
          </button>
          <IconButton label="Toggle sidebar" onClick={toggleSidebar} className="hidden lg:inline-flex">
            <ChevronLeft className={cn("size-4 transition-transform", collapsed && "rotate-180")} />
          </IconButton>
        </div>
        <div className="flex-1 overflow-auto p-2">
          <div className="px-2 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Workspace</div>
          <nav className="grid gap-1">
            {workspaceNav.map((item) => {
              const content = (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]",
                      isActive && "bg-[var(--bg-surface-2)] text-[var(--text-primary)]",
                    )
                  }
                >
                  <item.icon className="size-4 shrink-0" />
                  {!collapsed ? <span className="flex-1">{item.label}</span> : null}
                  {item.label === "Tasks" && !collapsed ? (
                    <span className="rounded-[var(--radius-chip)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 text-[11px]">{myTasks.length}</span>
                  ) : null}
                </NavLink>
              );
              return collapsed ? <Tooltip key={item.href} content={item.label}>{content}</Tooltip> : content;
            })}
          </nav>
          <div className="px-2 py-3 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)]">Admin</div>
          <nav className="grid gap-1">
            {adminNav.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]",
                    isActive && "bg-[var(--bg-surface-2)] text-[var(--text-primary)]",
                  )
                }
              >
                <item.icon className="size-4" />
                {!collapsed ? <span>{item.label}</span> : null}
              </NavLink>
            ))}
          </nav>
        </div>
        {!collapsed ? (
          <div className="border-t border-[var(--border-subtle)] p-3">
            <Card className="mb-3 bg-[var(--bg-surface-2)]">
              <div className="text-sm font-medium">Scale plan</div>
              <div className="text-sm text-[var(--text-secondary)]">11,420 / 15,000 evidence items</div>
            </Card>
            <div className="flex items-center gap-3">
              <Avatar name={currentUser?.name ?? "User"} size={32} />
              <div>
                <div className="text-sm font-medium">{currentUser?.name}</div>
                <div className="text-xs text-[var(--text-tertiary)]">{currentUser?.role}</div>
              </div>
            </div>
          </div>
        ) : null}
      </aside>
    </>
  );
}
