import { useMemo, useRef, useState } from "react";
import { Bell, ChevronDown, LaptopMinimal, Menu as MenuIcon, MoonStar, Search, Rows3, SunMedium } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Avatar, Button, IconButton, Menu } from "@/components/ui";
import { useUiStore } from "@/stores/useUiStore";
import { useNotificationsStore } from "@/stores/useNotificationsStore";
import { useEntitiesStore, selectCurrentUser } from "@/stores/useEntitiesStore";
import { Breadcrumbs } from "./Breadcrumbs";
import { useKeyboardShortcut } from "@/hooks/useKeyboardShortcut";

export function Header(): JSX.Element {
  const navigate = useNavigate();
  const user = useEntitiesStore(selectCurrentUser);
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);
  const toggleDensity = useUiStore((state) => state.toggleDensity);
  const notificationsOpen = useUiStore((state) => state.notificationsOpen);
  const setNotificationsOpen = useUiStore((state) => state.setNotificationsOpen);
  const setCommandPaletteOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const sidebarMobileOpen = useUiStore((state) => state.sidebarMobileOpen);
  const setSidebarMobileOpen = useUiStore((state) => state.setSidebarMobileOpen);
  const unreadCount = useNotificationsStore((state) => state.unreadCount);
  const notifications = useNotificationsStore((state) => state.items);
  const markRead = useNotificationsStore((state) => state.markRead);
  const markAllRead = useNotificationsStore((state) => state.markAllRead);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef<HTMLButtonElement | null>(null);

  useKeyboardShortcut((event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      setCommandPaletteOpen(true);
    }
  });

  const grouped = useMemo(() => {
    const today = notifications.slice(0, 2);
    const yesterday = notifications.slice(2, 4);
    const earlier = notifications.slice(4);
    return { today, yesterday, earlier };
  }, [notifications]);

  return <header className="header fixed left-0 right-0 top-0 z-20 flex h-14 items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-app)] px-3 pl-[calc(1rem+15rem)] sm:pl-[calc(1rem+var(--sidebar-width,15rem))]">
    <IconButton aria-label="Open sidebar" tone="ghost" className="sm:hidden" onClick={() => setSidebarMobileOpen(!sidebarMobileOpen)}><MenuIcon className="h-4 w-4" /></IconButton>
    <div className="min-w-0 flex-1"><Breadcrumbs /></div>
    <Button ref={searchRef} tone="secondary" className="command-trigger hidden w-[320px] justify-between bg-[var(--bg-surface)] text-[var(--text-secondary)] md:inline-flex" onClick={() => setCommandPaletteOpen(true)}><span className="flex items-center gap-2"><Search className="h-4 w-4" />Search controls, risks, vendors…</span><span className="text-xs">⌘K</span></Button>
    <div className="ml-auto flex items-center gap-1">
      <IconButton aria-label="Toggle theme" tone="ghost" onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light")}>{theme === "dark" ? <MoonStar className="h-4 w-4" /> : theme === "system" ? <LaptopMinimal className="h-4 w-4" /> : <SunMedium className="h-4 w-4" />}</IconButton>
      <IconButton aria-label="Toggle density" tone="ghost" onClick={toggleDensity}><Rows3 className="h-4 w-4" /></IconButton>
      <IconButton aria-label="Notifications" tone="ghost" onClick={() => setNotificationsOpen(!notificationsOpen)}><Bell className="h-4 w-4" />{unreadCount > 0 ? <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--danger-fg)]" /> : null}</IconButton>
      <IconButton aria-label="User menu" tone="ghost" onClick={() => setUserMenuOpen(!userMenuOpen)}>{user ? <Avatar name={user.name} className="h-7 w-7" /> : <ChevronDown className="h-4 w-4" />}</IconButton>
    </div>
    {notificationsOpen ? <div className="absolute right-3 top-14 w-[360px] rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-popover)]"><div className="mb-2 flex items-center justify-between px-2"><div className="text-sm font-semibold">Notifications</div><Button tone="ghost" size="sm" onClick={markAllRead}>Mark all read</Button></div>{(["Today", "Yesterday", "Earlier"] as const).map((group) => <div key={group} className="mb-2"><div className="px-2 py-1 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)]">{group}</div>{(group === "Today" ? grouped.today : group === "Yesterday" ? grouped.yesterday : grouped.earlier).map((item) => <button key={item.id} className="w-full rounded-[var(--radius-control)] px-2 py-2 text-left text-sm hover:bg-[var(--bg-surface-2)]" onClick={() => markRead(item.id)}><div className="font-medium">{item.title}</div><div className="text-xs text-[var(--text-secondary)]">{item.body}</div></button>)}</div>)}</div> : null}
    {userMenuOpen ? <Menu open items={[{ id: "profile", label: "Profile" }, { id: "switch", label: "Switch workspace" }, { id: "signout", label: "Sign out" }]} onSelect={(id) => { setUserMenuOpen(false); if (id === "signout") navigate("/"); }} /> : null}
  </header>;
}
