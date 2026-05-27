import { formatDistanceToNow, isToday, isYesterday } from "date-fns";
import { Bell, Menu, Monitor, Moon, Search, Sun } from "lucide-react";
import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { Popover, IconButton, Avatar } from "../ui";
import { useNotificationsStore, useUiStore, useEntitiesStore } from "../../stores";
import { workspaceNav } from "./nav";

interface HeaderProps {
  onToggleMobileSidebar: () => void;
}

function breadcrumbs(pathname: string): string[] {
  const chunks = pathname.split("/").filter(Boolean);
  if (chunks.length === 0) return ["Overview"];
  const nav = workspaceNav.find((item) => item.path === `/${chunks.join("/")}`);
  if (nav) return [nav.label];
  if (chunks[0] === "app" && chunks[1]) {
    return [chunks[1].replace(/-/g, " "), chunks.slice(2).join(" / ")].filter(Boolean);
  }
  return chunks;
}

export function Header({ onToggleMobileSidebar }: HeaderProps) {
  const location = useLocation();
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);
  const toggleDensity = useUiStore((state) => state.toggleDensity);
  const setPaletteOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const notificationItems = useNotificationsStore((state) => state.items);
  const markRead = useNotificationsStore((state) => state.markRead);
  const markAllRead = useNotificationsStore((state) => state.markAllRead);
  const peopleMap = useEntitiesStore((state) => state.people);
  const people = useMemo(() => Object.values(peopleMap), [peopleMap]);
  const user = people.find((person) => person.isCurrentUser) ?? people[0];
  const unread = notificationItems.filter((item) => !item.read).length;
  const grouped = useMemo(() => {
    return {
      Today: notificationItems.filter((item) => isToday(new Date(item.createdAt))),
      Yesterday: notificationItems.filter((item) => isYesterday(new Date(item.createdAt))),
      Earlier: notificationItems.filter((item) => !isToday(new Date(item.createdAt)) && !isYesterday(new Date(item.createdAt)))
    };
  }, [notificationItems]);
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3" data-print-hide="true">
      <button type="button" aria-label="Open sidebar" onClick={onToggleMobileSidebar} className="md:hidden">
        <Menu className="h-4 w-4" />
      </button>
      <nav className="text-sm text-[var(--text-secondary)]">{breadcrumbs(location.pathname).join(" / ")}</nav>
      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        className="mx-auto hidden h-9 min-w-60 max-w-xl flex-1 items-center rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface-2)] px-3 text-sm text-[var(--text-tertiary)] md:flex"
      >
        <Search className="mr-2 h-4 w-4" />
        Search controls, risks, vendors…
        <span className="ml-auto text-xs tabular">⌘K</span>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <IconButton
          label="Toggle theme"
          icon={theme === "light" ? <Sun className="h-4 w-4" /> : theme === "dark" ? <Moon className="h-4 w-4" /> : <Monitor className="h-4 w-4" />}
          onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light")}
        />
        <IconButton label="Toggle density" icon={<span className="text-xs">≡</span>} onClick={toggleDensity} />
        <Popover
          trigger={
            <div className="relative">
              <Bell className="h-4 w-4" />
              {unread > 0 ? <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[var(--danger-fg)]" /> : null}
            </div>
          }
        >
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold">Notifications</div>
            <button type="button" className="text-xs text-[var(--text-secondary)]" onClick={markAllRead}>
              Mark all read
            </button>
          </div>
          {Object.entries(grouped).map(([group, items]) => (
            <section key={group} className="mb-2">
              <div className="label">{group}</div>
              {items.map((item) => (
                <button key={item.id} type="button" onClick={() => markRead(item.id)} className="mt-1 block w-full rounded-[6px] p-2 text-left hover:bg-[var(--bg-surface-2)]">
                  <div className="text-sm">{item.title}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {item.body} · {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                  </div>
                </button>
              ))}
            </section>
          ))}
        </Popover>
        <Avatar name={user?.name ?? "User"} size="sm" />
      </div>
    </header>
  );
}
