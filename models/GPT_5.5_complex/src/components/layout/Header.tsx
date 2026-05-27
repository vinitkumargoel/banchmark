import { Bell, Command, Menu, Moon, Rows3, Sun, Monitor, PanelLeft } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useNotificationsStore } from "../../stores/notifications";
import { useUiStore } from "../../stores/ui";
import { Avatar, IconButton, KbdHint, Popover } from "../ui";
import { NotificationsPanel } from "./NotificationsPanel";

type Props = { onMenu: () => void };

export function Header({ onMenu }: Props) {
  const location = useLocation();
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);
  const toggleDensity = useUiStore((state) => state.toggleDensity);
  const setPalette = useUiStore((state) => state.setCommandPaletteOpen);
  const unread = useNotificationsStore((state) => state.notifications.filter((item) => !item.read).length);
  const crumbs = breadcrumb(location.pathname);
  return (
    <header className="app-header sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3">
      <IconButton label="Open navigation" className="md:hidden" onClick={onMenu}><PanelLeft size={18} /></IconButton>
      <div className="min-w-0 flex-1 truncate text-sm text-[var(--text-secondary)]">{crumbs.join(" / ")}</div>
      <button type="button" onClick={() => setPalette(true)} className="hidden h-9 min-w-60 max-w-[480px] flex-1 items-center justify-between rounded-md border border-[var(--border)] bg-[var(--bg-surface-2)] px-3 text-sm text-[var(--text-tertiary)] md:flex">
        <span className="inline-flex items-center gap-2"><Command size={15} /> Search controls, risks, vendors...</span><KbdHint>⌘K</KbdHint>
      </button>
      <IconButton label="Cycle theme" onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light")}>
        {theme === "light" ? <Sun size={17} /> : theme === "dark" ? <Moon size={17} /> : <Monitor size={17} />}
      </IconButton>
      <IconButton label="Toggle density" onClick={toggleDensity}><Rows3 size={17} /></IconButton>
      <Popover trigger={() => <button aria-label="Notifications" type="button" className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"><Bell size={17} />{unread ? <span className="absolute right-2 top-2 h-2 w-2 rounded bg-[var(--danger-fg)]" /> : null}</button>}>
        {() => <NotificationsPanel />}
      </Popover>
      <Popover trigger={() => <button aria-label="User menu" type="button"><Avatar name="Aisha Raman" /></button>}>
        {() => <div className="grid gap-1 text-sm"><button className="rounded px-2 py-1 text-left hover:bg-[var(--bg-surface-2)]">Profile</button><button className="rounded px-2 py-1 text-left hover:bg-[var(--bg-surface-2)]">Switch workspace</button><button className="rounded px-2 py-1 text-left hover:bg-[var(--bg-surface-2)]">Sign out</button></div>}
      </Popover>
      <IconButton label="Open command palette" className="md:hidden" onClick={() => setPalette(true)}><Menu size={17} /></IconButton>
    </header>
  );
}

function breadcrumb(pathname: string): string[] {
  if (pathname === "/app") return ["Overview"];
  return pathname.split("/").filter((part) => part && part !== "app").map((part) => part.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()));
}
