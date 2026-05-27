import { ChevronLeft, ChevronsUpDown } from "lucide-react";
import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { workspaceNav, adminNav } from "./nav";
import { Avatar, Badge, Button, Menu, Tooltip } from "../ui";
import { useEntitiesStore, useUiStore } from "../../stores";

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const location = useLocation();
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const peopleMap = useEntitiesStore((state) => state.people);
  const tasksMap = useEntitiesStore((state) => state.tasks);
  const people = useMemo(() => Object.values(peopleMap), [peopleMap]);
  const current = people.find((person) => person.isCurrentUser) ?? people[0];
  const myTasks = useMemo(
    () => Object.values(tasksMap).filter((task) => task.assigneeId === current?.id && task.state !== "done").length,
    [current?.id, tasksMap]
  );
  const shellClass = useMemo(() => (collapsed ? "w-14" : "w-60"), [collapsed]);
  return (
    <>
      {mobileOpen ? <button type="button" onClick={onCloseMobile} className="fixed inset-0 z-30 bg-[var(--bg-overlay)] md:hidden" /> : null}
      <aside
        className={`${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } fixed z-40 h-full border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all md:static ${shellClass}`}
        data-print-hide="true"
      >
        <div className="flex h-full flex-col p-2">
          <button type="button" className="mb-2 flex h-9 items-center justify-between rounded-[6px] border border-[var(--border)] px-2 text-left text-sm">
            <span className="inline-flex items-center gap-2">
              <span className="h-6 w-6 rounded-[6px] bg-slate-800 text-xs text-white grid place-items-center">HD</span>
              {!collapsed ? "Helix Demo, Inc." : null}
            </span>
            {!collapsed ? <ChevronsUpDown className="h-4 w-4" /> : null}
          </button>
          <div className="label mb-1 px-2">Workspace</div>
          <nav className="space-y-1">
            {workspaceNav.map((item) => {
              const active = location.pathname === item.path;
              const row = (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex h-8 items-center gap-2 rounded-[6px] px-2 text-sm ${
                    active ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed ? <span>{item.label}</span> : null}
                  {item.label === "Tasks" && !collapsed ? <Badge>{myTasks}</Badge> : null}
                </Link>
              );
              return collapsed ? (
                <Tooltip key={item.path} label={item.label}>
                  {row}
                </Tooltip>
              ) : (
                row
              );
            })}
          </nav>
          <div className="label mb-1 mt-3 px-2">Admin</div>
          <nav className="space-y-1">
            {adminNav.map((item) => (
              <Link key={item.path} to={item.path} className="flex h-8 items-center gap-2 rounded-[6px] px-2 text-sm text-[var(--text-secondary)]">
                <item.icon className="h-4 w-4 shrink-0" />
                {!collapsed ? item.label : null}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-2">
            {!collapsed ? (
              <div className="rounded-[8px] border border-[var(--border)] p-2 text-xs text-[var(--text-secondary)]">
                <div>Scale plan</div>
                <div className="tabular">11,420 / 15,000 evidence items</div>
              </div>
            ) : null}
            <Menu
              trigger={
                <div className="flex w-full items-center gap-2 rounded-[6px] border border-[var(--border)] p-1.5">
                  <Avatar name={current?.name ?? "Unknown"} size="sm" />
                  {!collapsed ? (
                    <span className="text-left text-xs">
                      <div>{current?.name}</div>
                      <div className="text-[var(--text-tertiary)]">{current?.role}</div>
                    </span>
                  ) : null}
                </div>
              }
              items={[
                { id: "profile", label: "Profile", onSelect: () => undefined },
                { id: "workspace", label: "Switch workspace", onSelect: () => undefined },
                { id: "signout", label: "Sign out", onSelect: () => undefined }
              ]}
            />
            <Button variant="ghost" className="w-full justify-start" onClick={toggleSidebar}>
              <ChevronLeft className="h-4 w-4" />
              {!collapsed ? "Collapse" : null}
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
