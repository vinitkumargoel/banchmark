import { Sun, Moon, Monitor, AlignJustify, Search, SlidersHorizontal } from "lucide-react";
import { clsx } from "clsx";
import { useUiStore } from "../../stores/uiStore";
import { IconButton } from "../ui/IconButton";
import { Breadcrumb } from "./Breadcrumb";
import { NotificationsPanel } from "./NotificationsPanel";
import { KbdHint } from "../ui/KbdHint";
import { Menu } from "../ui/Menu";
import type { MenuItem } from "../ui/Menu";

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

export function Header({ onMobileMenuToggle }: HeaderProps) {
  const { theme, setTheme, density, setDensity, openCommandPalette } = useUiStore();

  const themeItems: MenuItem[] = [
    {
      id: "light",
      label: "Light",
      icon: <Sun size={14} />,
      checked: theme === "light",
      onClick: () => setTheme("light"),
    },
    {
      id: "dark",
      label: "Dark",
      icon: <Moon size={14} />,
      checked: theme === "dark",
      onClick: () => setTheme("dark"),
    },
    {
      id: "system",
      label: "System",
      icon: <Monitor size={14} />,
      checked: theme === "system",
      onClick: () => setTheme("system"),
    },
  ];

  const densityItems: MenuItem[] = [
    {
      id: "comfortable",
      label: "Comfortable",
      checked: density === "comfortable",
      onClick: () => setDensity("comfortable"),
    },
    {
      id: "compact",
      label: "Compact",
      checked: density === "compact",
      onClick: () => setDensity("compact"),
    },
  ];

  return (
    <header className={clsx(
      "h-14 px-4 flex items-center justify-between gap-4",
      "bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] shrink-0"
    )}>
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          className="md:hidden text-[var(--text-tertiary)] hover:text-[var(--text-primary)] p-1"
          onClick={onMobileMenuToggle}
          aria-label="Open navigation"
        >
          <AlignJustify size={18} />
        </button>
        <Breadcrumb />
      </div>

      {/* Right */}
      <div className="flex items-center gap-1">
        {/* Command palette trigger */}
        <button
          onClick={openCommandPalette}
          className={clsx(
            "hidden md:flex items-center gap-2 h-7 px-3 text-xs text-[var(--text-tertiary)]",
            "bg-[var(--bg-surface-2)] border border-[var(--border)] rounded-[6px]",
            "hover:border-[var(--border-strong)] transition-colors min-w-[200px]"
          )}
          aria-label="Open command palette"
        >
          <Search size={12} />
          <span className="flex-1 text-left">Search...</span>
          <KbdHint keys={["meta", "k"]} />
        </button>

        <IconButton
          aria-label="Open search"
          className="md:hidden"
          onClick={openCommandPalette}
        >
          <Search size={16} />
        </IconButton>

        {/* Theme */}
        <Menu
          items={themeItems}
          align="end"
          trigger={(open, setOpen) => (
            <IconButton
              aria-label="Change theme"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              active={open}
            >
              {theme === "dark" ? <Moon size={16} /> : theme === "light" ? <Sun size={16} /> : <Monitor size={16} />}
            </IconButton>
          )}
        />

        {/* Density */}
        <Menu
          items={densityItems}
          align="end"
          trigger={(open, setOpen) => (
            <IconButton
              aria-label="Change density"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              active={open}
            >
              <SlidersHorizontal size={16} />
            </IconButton>
          )}
        />

        <NotificationsPanel />
      </div>
    </header>
  );
}
