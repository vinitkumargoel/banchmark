import { Bell, LayoutGrid, Menu, Monitor, Moon, Search, Sun } from "lucide-react";
import { useRef, useState } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { NotificationsPanel } from "@/components/layout/NotificationsPanel";
import { Avatar } from "@/components/ui/Avatar";
import { IconButton } from "@/components/ui/IconButton";
import { KbdHint } from "@/components/ui/KbdHint";
import { Popover } from "@/components/ui/Popover";
import { useEntitiesStore } from "@/stores/entities-store";
import { selectCurrentUser } from "@/stores/entities-selectors";
import { useUiStore } from "@/stores/ui-store";

export function AppHeader({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  const currentUser = useEntitiesStore(selectCurrentUser);
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);
  const toggleDensity = useUiStore((state) => state.toggleDensity);
  const openPalette = useUiStore((state) => state.setPaletteOpen);
  const notifications = useUiStore((state) => state.notifications);
  const bellRef = useRef<HTMLButtonElement>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <>
      <header
        data-print-hidden="true"
        className="sticky top-0 z-30 flex h-[var(--header-height)] items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-app)] px-4"
      >
        <div className="flex items-center gap-3">
          <IconButton label="Open sidebar" onClick={onOpenSidebar} className="lg:hidden">
            <Menu className="size-4" />
          </IconButton>
          <Breadcrumbs />
        </div>
        <button
          type="button"
          onClick={() => openPalette(true)}
          className="focus-ring hidden h-10 min-w-[280px] items-center gap-3 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-secondary)] md:flex"
        >
          <Search className="size-4" />
          <span className="flex-1 text-left">Search controls, risks, vendors…</span>
          <KbdHint>⌘K</KbdHint>
        </button>
        <div className="flex items-center gap-2">
          <IconButton
            label="Toggle theme"
            onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light")}
          >
            {theme === "light" ? <Sun className="size-4" /> : theme === "dark" ? <Moon className="size-4" /> : <Monitor className="size-4" />}
          </IconButton>
          <IconButton label="Toggle density" onClick={toggleDensity}>
            <LayoutGrid className="size-4" />
          </IconButton>
          <IconButton
            ref={bellRef}
            label="Notifications"
            onClick={() => setNotificationsOpen((value) => !value)}
            className="relative"
          >
            <Bell className="size-4" />
            {unread > 0 ? <span className="absolute right-2 top-2 size-2 rounded-full bg-[var(--danger-fg)]" /> : null}
          </IconButton>
          <Avatar name={currentUser?.name ?? "User"} size={32} />
        </div>
      </header>
      <Popover anchorRef={bellRef} open={notificationsOpen} onClose={() => setNotificationsOpen(false)} width={360}>
        <NotificationsPanel />
      </Popover>
      <CommandPalette />
    </>
  );
}
