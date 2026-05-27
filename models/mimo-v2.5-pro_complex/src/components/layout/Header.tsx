import { Search, Sun, Moon, Monitor, Bell, Menu as MenuIcon, Rows3 } from "lucide-react";
import clsx from "clsx";
import { useUiStore, selectUnreadCount } from "../../stores/ui-store";
import { useCurrentPerson } from "../../stores/entities-store";
import { IconButton } from "../ui/IconButton";
import { Avatar } from "../ui/Avatar";
import { Tooltip } from "../ui/Tooltip";
import { Popover } from "../ui/Popover";
import { NotificationsPanel } from "./NotificationsPanel";
import { Breadcrumb } from "./Breadcrumb";

export function Header() {
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const density = useUiStore((s) => s.density);
  const setDensity = useUiStore((s) => s.setDensity);
  const setCommandPaletteOpen = useUiStore((s) => s.setCommandPaletteOpen);
  const unreadCount = useUiStore(selectUnreadCount);
  const currentPerson = useCurrentPerson();

  const themeOptions = [
    { value: "light" as const, icon: Sun, label: "Light" },
    { value: "dark" as const, icon: Moon, label: "Dark" },
    { value: "system" as const, icon: Monitor, label: "System" },
  ];

  return (
    <header
      data-header
      className="flex items-center gap-4 h-14 px-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      {/* Mobile hamburger */}
      <IconButton
        icon={<MenuIcon className="w-4 h-4" />}
        aria-label="Open menu"
        className="lg:hidden"
        onClick={() => useUiStore.getState().setSidebarCollapsed(false)}
      />

      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Spacer */}
      <div className="flex-1" />

      {/* Command palette trigger */}
      <button
        onClick={() => setCommandPaletteOpen(true)}
        className={clsx(
          "hidden md:flex items-center gap-2 h-8 px-3 min-w-[240px] max-w-[480px]",
          "rounded-[var(--radius-input)] border border-[var(--border)]",
          "bg-[var(--bg-surface-2)] text-[var(--text-tertiary)] text-sm",
          "hover:border-[var(--border-strong)] transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--focus-ring)]"
        )}
      >
        <Search className="w-4 h-4 shrink-0" />
        <span className="flex-1 text-left">Search controls, risks, vendors…</span>
        <kbd className="inline-flex items-center gap-0.5 text-[10px] font-mono">
          <kbd className="px-1 py-0.5 rounded border border-[var(--border)] bg-[var(--bg-surface)]">⌘</kbd>
          <kbd className="px-1 py-0.5 rounded border border-[var(--border)] bg-[var(--bg-surface)]">K</kbd>
        </kbd>
      </button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Theme toggle */}
      <div className="flex items-center gap-0.5 rounded-[var(--radius-input)] border border-[var(--border)] p-0.5">
        {themeOptions.map(({ value, icon: Icon, label }) => (
          <Tooltip key={value} content={label}>
            <button
              onClick={() => setTheme(value)}
              className={clsx(
                "inline-flex items-center justify-center w-7 h-7 rounded-[4px] transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--focus-ring)]",
                theme === value
                  ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]"
                  : "text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
              )}
              aria-label={`Set theme to ${label}`}
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          </Tooltip>
        ))}
      </div>

      {/* Density toggle */}
      <Tooltip content={density === "compact" ? "Switch to comfortable" : "Switch to compact"}>
        <IconButton
          icon={<Rows3 className="w-4 h-4" />}
          aria-label="Toggle density"
          onClick={() => setDensity(density === "compact" ? "comfortable" : "compact")}
        />
      </Tooltip>

      {/* Notifications */}
      <Popover
        trigger={
          <div className="relative">
            <IconButton
              icon={<Bell className="w-4 h-4" />}
              aria-label="Notifications"
            />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 text-[9px] font-bold text-white bg-[var(--danger-fg)] rounded-full">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </div>
        }
        align="end"
        className="w-80"
      >
        <NotificationsPanel />
      </Popover>

      {/* User avatar */}
      {currentPerson && (
        <Tooltip content={currentPerson.name}>
          <Avatar name={currentPerson.name} size="sm" />
        </Tooltip>
      )}
    </header>
  );
}
