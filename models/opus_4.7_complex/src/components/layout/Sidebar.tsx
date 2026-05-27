// file: src/components/layout/Sidebar.tsx
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useUiStore } from "@/stores/uiStore";
import { Drawer, Tooltip } from "@/components/ui";
import { SidebarContent } from "./SidebarContent";
import { cn } from "@/lib/cn";

export function Sidebar() {
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggle = useUiStore((s) => s.toggleSidebar);
  const mobileOpen = useUiStore((s) => s.mobileNavOpen);
  const setMobileOpen = useUiStore((s) => s.setMobileNavOpen);

  return (
    <>
      <aside
        data-print="hide"
        className={cn(
          "relative hidden shrink-0 flex-col border-r border-subtle bg-surface transition-[width] duration-200 lg:flex",
          collapsed ? "w-[56px]" : "w-[240px]",
        )}
      >
        <SidebarContent collapsed={collapsed} />
        <Tooltip content={collapsed ? "Expand sidebar" : "Collapse sidebar"} placement="bottom">
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={toggle}
            className="absolute -right-3 top-16 z-10 grid size-6 place-items-center rounded-full border border-subtle bg-surface text-tertiary shadow-pop hover:text-primary"
          >
            {collapsed ? <PanelLeftOpen className="size-3.5" /> : <PanelLeftClose className="size-3.5" />}
          </button>
        </Tooltip>
      </aside>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} side="left" width={264} ariaLabel="Navigation">
        <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
      </Drawer>
    </>
  );
}
