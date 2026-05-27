// file: src/components/layout/Header.tsx
import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import clsx from "clsx";
import {
  Search, Sun, Moon, Monitor, Rows3, Bell, ChevronDown,
} from "lucide-react";
import { useUiStore } from "../../stores/useUiStore";
import { useEntitiesStore } from "../../stores/useEntitiesStore";
import { Avatar } from "../ui/Avatar";
import { Popover } from "../ui/Popover";
import { Menu } from "../ui/Menu";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";
import { KbdHint } from "../ui/KbdHint";

const breadcrumbMap: Record<string, string> = {
  "/app": "Overview",
  "/app/tasks": "Tasks",
  "/app/frameworks": "Frameworks",
  "/app/controls": "Controls",
  "/app/evidence": "Evidence",
  "/app/risks": "Risks",
  "/app/vendors": "Vendors",
  "/app/audits": "Audits",
  "/app/incidents": "Incidents",
  "/app/policies": "Policies",
  "/app/trainings": "Trainings",
  "/app/people": "People",
  "/app/reports": "Reports",
  "/app/settings": "Settings",
};

export function Header() {
  const location = useLocation();
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const density = useUiStore((s) => s.density);
  const setDensity = useUiStore((s) => s.setDensity);
  const setCommandPaletteOpen = useUiStore((s) => s.setCommandPaletteOpen);
  const notifications = useEntitiesStore((s) => s.notifications);
  const markNotificationRead = useEntitiesStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useEntitiesStore((s) => s.markAllNotificationsRead);
  const people = useEntitiesStore((s) => s.people);
  const currentUser = people.find((p) => p.isCurrentUser);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const breadcrumb = useCallback(() => {
    const path = location.pathname;
    const parts: string[] = [];
    const segments = path.split("/").filter(Boolean);
    let current = "";
    for (const seg of segments) {
      current += "/" + seg;
      const label = breadcrumbMap[current];
      if (label) parts.push(label);
      else if (seg.startsWith("CTL-") || seg.startsWith("RSK-") || seg.startsWith("AUD-") || seg.startsWith("INC-") || seg.startsWith("POL-") || seg.startsWith("VND-")) {
        parts.push(seg);
      }
    }
    return parts;
  }, [location.pathname]);

  const breadcrumbParts = breadcrumb();

  const themeItems = [
    { id: "light", label: "Light", icon: <Sun className="h-4 w-4" />, onClick: () => setTheme("light") },
    { id: "dark", label: "Dark", icon: <Moon className="h-4 w-4" />, onClick: () => setTheme("dark") },
    { id: "system", label: "System", icon: <Monitor className="h-4 w-4" />, onClick: () => setTheme("system") },
  ];

  const themeIcon = theme === "dark" ? <Moon className="h-4 w-4" /> : theme === "light" ? <Sun className="h-4 w-4" /> : <Monitor className="h-4 w-4" />;
  const grouped = useCallback(() => {
    const now = Date.now();
    const day = 86400000;
    const today: typeof notifications = [];
    const yesterday: typeof notifications = [];
    const earlier: typeof notifications = [];
    for (const n of notifications) {
      const age = (now - new Date(n.timestamp).getTime()) / day;
      if (age < 1) today.push(n);
      else if (age < 2) yesterday.push(n);
      else earlier.push(n);
    }
    return { today, yesterday, earlier };
  }, [notifications])();

  return (
    <header className="flex items-center h-14 px-4 border-b border-border-subtle bg-bg-surface gap-3 flex-shrink-0">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1 text-[13px] text-text-secondary min-w-0">
        {breadcrumbParts.map((part, i) => (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <span className="text-text-tertiary">/</span>}
            <span className={i === breadcrumbParts.length - 1 ? "text-text-primary font-medium" : ""}>
              {part}
            </span>
          </span>
        ))}
      </nav>

      {/* Center spacer */}
      <div className="flex-1" />

      {/* Command palette trigger */}
      <button
        onClick={() => setCommandPaletteOpen(true)}
        className={clsx(
          "flex items-center gap-2 h-8 rounded-[var(--radius-input)] border border-border bg-bg-surface-2",
          "px-3 text-[13px] text-text-tertiary hover:border-border-strong transition-colors",
          "w-[240px] md:w-[320px] lg:w-[480px]"
        )}
      >
        <Search className="h-3.5 w-3.5 text-text-tertiary" />
        <span className="flex-1 text-left truncate">Search controls, risks, vendors…</span>
        <KbdHint keys={["⌘", "K"]} />
      </button>

      <div className="flex-1" />

      {/* Theme toggle */}
      <Menu
        align="right"
        trigger={
          <IconButton aria-label="Toggle theme" size="sm">
            {themeIcon}
          </IconButton>
        }
        items={themeItems}
      />

      {/* Density toggle */}
      <IconButton
        aria-label="Toggle density"
        size="sm"
        onClick={() => setDensity(density === "comfortable" ? "compact" : "comfortable")}
      >
        <Rows3 className="h-4 w-4" />
      </IconButton>

      {/* Notifications */}
      <Popover
        align="right"
        trigger={
          <div className="relative">
            <IconButton aria-label="Notifications" size="sm">
              <Bell className="h-4 w-4" />
            </IconButton>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[var(--danger-fg)] text-[9px] font-medium text-white px-0.5">
                {unreadCount}
              </span>
            )}
          </div>
        }
        className="w-[360px] max-h-[480px]"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle">
          <span className="text-[13px] font-semibold text-text-primary">Notifications</span>
          {unreadCount > 0 && (
            <Button size="sm" variant="ghost" onClick={markAllNotificationsRead}>
              Mark all read
            </Button>
          )}
        </div>
        <div className="overflow-y-auto max-h-[400px]">
          {(["today", "yesterday", "earlier"] as const).map((group) => {
            const items = grouped[group];
            if (items.length === 0) return null;
            return (
              <div key={group}>
                <div className="px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary">
                  {group === "today" ? "Today" : group === "yesterday" ? "Yesterday" : "Earlier"}
                </div>
                {items.map((n) => (
                  <button
                    key={n.id}
                    className={clsx(
                      "w-full text-left px-4 py-2.5 transition-colors hover:bg-bg-surface-2",
                      !n.read && "bg-[var(--info-bg)]"
                    )}
                    onClick={() => markNotificationRead(n.id)}
                  >
                    <div className="flex items-start gap-2">
                      {!n.read && <span className="mt-1.5 h-2 w-2 rounded-full bg-[var(--info-fg)] flex-shrink-0" />}
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-text-primary">{n.title}</div>
                        <div className="text-[12px] text-text-secondary">{n.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            );
          })}
          {notifications.length === 0 && (
            <div className="px-4 py-8 text-center text-[13px] text-text-tertiary">No notifications</div>
          )}
        </div>
      </Popover>

      {/* User menu */}
      <Menu
        align="right"
        trigger={
          <button className="flex items-center gap-2 p-1 rounded-[var(--radius-input)] hover:bg-bg-surface-2">
            <Avatar name={currentUser?.name ?? "SC"} size="sm" />
            <ChevronDown className="h-3 w-3 text-text-tertiary hidden md:block" />
          </button>
        }
        items={[
          { id: "profile", label: "Profile" },
          { id: "switch-ws", label: "Switch workspace" },
          { id: "signout", label: "Sign out" },
        ]}
      />
    </header>
  );
}
