// file: src/components/layout/Header.tsx
import { useNavigate } from "react-router-dom";
import { Menu as MenuIcon, Bell, Search, Sun, Moon, Monitor, Rows3, User, Settings, LogOut } from "lucide-react";
import { useUiStore } from "@/stores/uiStore";
import { useNotificationsStore, selectUnreadCount } from "@/stores/notificationsStore";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { Avatar, IconButton, KbdHint, Menu, Popover, Tooltip, type MenuEntry } from "@/components/ui";
import { Breadcrumbs } from "./Breadcrumbs";
import { NotificationsPanel } from "./NotificationsPanel";

const THEME_ICON = { light: Sun, dark: Moon, system: Monitor } as const;
const THEME_LABEL = { light: "Light", dark: "Dark", system: "System" } as const;

export function Header() {
  const navigate = useNavigate();
  const theme = useUiStore((s) => s.theme);
  const cycleTheme = useUiStore((s) => s.cycleTheme);
  const density = useUiStore((s) => s.density);
  const toggleDensity = useUiStore((s) => s.toggleDensity);
  const setMobileNav = useUiStore((s) => s.setMobileNavOpen);
  const openPalette = useUiStore((s) => s.setCommandPaletteOpen);
  const unread = useNotificationsStore(selectUnreadCount);
  const me = useEntitiesStore((s) => s.people.find((p) => p.id === s.currentUserId));
  const ThemeIcon = THEME_ICON[theme];

  const userMenu: MenuEntry[] = [
    { id: "profile", label: "Profile", icon: <User className="size-4" />, onSelect: () => navigate("/app/settings") },
    { id: "settings", label: "Settings", icon: <Settings className="size-4" />, onSelect: () => navigate("/app/settings") },
    { id: "d", divider: true },
    { id: "out", label: "Sign out", icon: <LogOut className="size-4" />, danger: true, onSelect: () => navigate("/") },
  ];

  return (
    <header data-print="hide" className="flex h-14 shrink-0 items-center gap-3 border-b border-subtle bg-surface px-3 sm:px-4">
      <IconButton aria-label="Open navigation" className="lg:hidden" icon={<MenuIcon className="size-4" />} onClick={() => setMobileNav(true)} />
      <div className="min-w-0 flex-1 lg:flex-none">
        <Breadcrumbs />
      </div>

      <button
        type="button"
        onClick={() => openPalette(true)}
        className="ml-auto hidden h-8 w-full max-w-md items-center gap-2 rounded-control border border-default bg-surface-2 px-2.5 text-[13px] text-tertiary transition-colors hover:border-strong sm:flex lg:mx-auto"
      >
        <Search className="size-3.5" aria-hidden />
        <span className="flex-1 text-left">Search controls, risks, vendors…</span>
        <KbdHint keys={["⌘", "K"]} />
      </button>

      <div className="flex items-center gap-0.5 sm:ml-auto lg:ml-0">
        <IconButton aria-label="Search" className="sm:hidden" icon={<Search className="size-4" />} onClick={() => openPalette(true)} />
        <Tooltip content={`Theme: ${THEME_LABEL[theme]}`} placement="bottom">
          <IconButton aria-label={`Theme: ${THEME_LABEL[theme]}. Click to change`} icon={<ThemeIcon className="size-4" />} onClick={cycleTheme} />
        </Tooltip>
        <Tooltip content={`Density: ${density}`} placement="bottom">
          <IconButton aria-label={`Density: ${density}. Click to toggle`} active={density === "compact"} icon={<Rows3 className="size-4" />} onClick={toggleDensity} />
        </Tooltip>
        <Popover
          placement="bottom-end"
          anchor={
            <span className="relative inline-flex">
              <IconButton aria-label={`Notifications${unread > 0 ? `, ${unread} unread` : ""}`} icon={<Bell className="size-4" />} />
              {unread > 0 && <span className="absolute right-1 top-1 size-1.5 rounded-full bg-danger ring-2 ring-surface" aria-hidden />}
            </span>
          }
          panelClassName="p-0"
        >
          {({ close }) => <NotificationsPanel close={close} />}
        </Popover>
        <Menu
          placement="bottom-end"
          label="Account menu"
          items={userMenu}
          anchor={
            <button type="button" aria-label="Account menu" className="ml-0.5 rounded-full">
              <Avatar name={me?.name ?? "User"} size="sm" decorative />
            </button>
          }
        />
      </div>
    </header>
  );
}
