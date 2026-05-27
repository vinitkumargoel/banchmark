import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: "default" | "success" | "warning" | "danger";
  duration?: number;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  href?: string;
  category: string;
}

export interface SavedView {
  id: string;
  name: string;
  params: string;
  createdAt: string;
}

export interface RecentEntity {
  id: string;
  entityType: string;
  entityId: string;
  label: string;
  href: string;
  visitedAt: string;
}

export interface DrawerState {
  type: string;
  id: string;
}

type Theme = "light" | "dark" | "system";
type Density = "comfortable" | "compact";
type ResolvedTheme = "light" | "dark";

interface UiState {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  density: Density;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  openDrawer: DrawerState | null;
  toasts: Toast[];
  notifications: Notification[];
  savedViews: Record<string, SavedView[]>;
  recentEntities: RecentEntity[];
  setTheme: (theme: Theme) => void;
  setDensity: (density: Density) => void;
  toggleSidebar: () => void;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  setDrawer: (drawer: DrawerState | null) => void;
  addToast: (toast: Omit<Toast, "id">) => void;
  dismissToast: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  addRecentEntity: (entity: Omit<RecentEntity, "visitedAt">) => void;
  addSavedView: (page: string, view: Omit<SavedView, "id" | "createdAt">) => void;
  removeSavedView: (page: string, id: string) => void;
  setNotifications: (notifications: Notification[]) => void;
}

function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme === "dark") return "dark";
  if (theme === "light") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(resolved: ResolvedTheme) {
  document.documentElement.setAttribute("data-theme", resolved);
}

function applyDensity(density: Density) {
  document.documentElement.setAttribute("data-density", density);
}

function genId() {
  return Math.random().toString(36).slice(2, 9);
}

const SAMPLE_NOTIFICATIONS: Notification[] = [
  { id: "N-001", title: "Evidence expiring soon", description: "15 evidence items expire within 30 days.", timestamp: new Date(Date.now() - 3600000).toISOString(), read: false, href: "/app/evidence", category: "Evidence" },
  { id: "N-002", title: "SOC 2 audit evidence requested", description: "Auditor requested 3 new evidence items for review.", timestamp: new Date(Date.now() - 7200000).toISOString(), read: false, href: "/app/audits/AUD-001", category: "Audit" },
  { id: "N-003", title: "Risk RSK-003 escalated", description: "Insider data exfiltration risk severity escalated to High.", timestamp: new Date(Date.now() - 86400000).toISOString(), read: false, href: "/app/risks", category: "Risk" },
  { id: "N-004", title: "Q4 access review due", description: "Q4 access review is due in 7 days.", timestamp: new Date(Date.now() - 86400000 * 2).toISOString(), read: true, href: "/app/controls/CTL-04003", category: "Control" },
  { id: "N-005", title: "INC-025 assigned to you", description: "Anomalous data export investigation assigned to you.", timestamp: new Date(Date.now() - 86400000 * 2).toISOString(), read: false, href: "/app/incidents/INC-025", category: "Incident" },
];

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: "system",
      resolvedTheme: "light",
      density: "comfortable",
      sidebarCollapsed: false,
      commandPaletteOpen: false,
      openDrawer: null,
      toasts: [],
      notifications: SAMPLE_NOTIFICATIONS,
      savedViews: {},
      recentEntities: [],

      setTheme: (theme) => {
        const resolved = resolveTheme(theme);
        applyTheme(resolved);
        set({ theme, resolvedTheme: resolved });
      },

      setDensity: (density) => {
        applyDensity(density);
        set({ density });
      },

      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

      openCommandPalette: () => set({ commandPaletteOpen: true }),
      closeCommandPalette: () => set({ commandPaletteOpen: false }),

      setDrawer: (drawer) => set({ openDrawer: drawer }),

      addToast: (toast) => {
        const id = genId();
        const newToast: Toast = { ...toast, id };
        set((s) => {
          const limited = s.toasts.slice(-2);
          return { toasts: [...limited, newToast] };
        });
        const duration = toast.duration ?? 4000;
        setTimeout(() => get().dismissToast(id), duration);
      },

      dismissToast: (id) =>
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      markNotificationRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markAllRead: () =>
        set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),

      addRecentEntity: (entity) => {
        set((s) => {
          const filtered = s.recentEntities.filter(
            (r) => !(r.entityType === entity.entityType && r.entityId === entity.entityId)
          );
          const updated: RecentEntity = { ...entity, visitedAt: new Date().toISOString() };
          return { recentEntities: [updated, ...filtered].slice(0, 10) };
        });
      },

      addSavedView: (page, view) => {
        set((s) => {
          const existing = s.savedViews[page] ?? [];
          const newView: SavedView = { ...view, id: genId(), createdAt: new Date().toISOString() };
          return { savedViews: { ...s.savedViews, [page]: [...existing, newView] } };
        });
      },

      removeSavedView: (page, id) => {
        set((s) => {
          const existing = s.savedViews[page] ?? [];
          return { savedViews: { ...s.savedViews, [page]: existing.filter((v) => v.id !== id) } };
        });
      },

      setNotifications: (notifications) => set({ notifications }),
    }),
    {
      name: "helix-ui",
      partialize: (s) => ({
        theme: s.theme,
        density: s.density,
        sidebarCollapsed: s.sidebarCollapsed,
        savedViews: s.savedViews,
        recentEntities: s.recentEntities,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const resolved = resolveTheme(state.theme);
          applyTheme(resolved);
          applyDensity(state.density);
          state.resolvedTheme = resolved;
        }
      },
    }
  )
);

// Set up system theme media query listener
if (typeof window !== "undefined") {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", () => {
    const { theme, setTheme } = useUiStore.getState();
    if (theme === "system") setTheme("system");
  });
}
