import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark" | "system";
export type Density = "compact" | "comfortable";

interface UiState {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  density: Density;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  openDrawer: { type: string; id: string } | null;
  notifications: Notification[];
  savedViews: Record<string, SavedView[]>;
  recentEntities: RecentEntity[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: "info" | "success" | "warning" | "error";
}

export interface SavedView {
  id: string;
  name: string;
  filters: Record<string, unknown>;
}

export interface RecentEntity {
  id: string;
  type: string;
  name: string;
  path: string;
  visitedAt: string;
}

interface UiActions {
  setTheme: (theme: Theme) => void;
  setDensity: (density: Density) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setOpenDrawer: (drawer: { type: string; id: string } | null) => void;
  addNotification: (notification: Omit<Notification, "id" | "createdAt" | "read">) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addSavedView: (page: string, view: SavedView) => void;
  removeSavedView: (page: string, viewId: string) => void;
  addRecentEntity: (entity: RecentEntity) => void;
  clearRecentEntities: () => void;
}

const getSystemTheme = (): "light" | "dark" => {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const applyTheme = (theme: Theme) => {
  const resolved = theme === "system" ? getSystemTheme() : theme;
  if (resolved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  return resolved;
};

const applyDensity = (density: Density) => {
  document.documentElement.setAttribute("data-density", density);
};

export const useUiStore = create<UiState & UiActions>()(
  persist(
    (set, get) => ({
      theme: "system" as Theme,
      resolvedTheme: getSystemTheme(),
      density: "comfortable" as Density,
      sidebarCollapsed: false,
      commandPaletteOpen: false,
      openDrawer: null,
      notifications: [],
      savedViews: {},
      recentEntities: [],

      setTheme: (theme: Theme) => {
        const resolved = applyTheme(theme);
        set({ theme, resolvedTheme: resolved });
      },

      setDensity: (density: Density) => {
        applyDensity(density);
        set({ density });
      },

      toggleSidebar: () => {
        const collapsed = !get().sidebarCollapsed;
        set({ sidebarCollapsed: collapsed });
      },

      setSidebarCollapsed: (collapsed: boolean) => {
        set({ sidebarCollapsed: collapsed });
      },

      setCommandPaletteOpen: (open: boolean) => {
        set({ commandPaletteOpen: open });
      },

      setOpenDrawer: (drawer) => {
        set({ openDrawer: drawer });
      },

      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          read: false,
        };
        set((state) => ({
          notifications: [newNotification, ...state.notifications],
        }));
      },

      markNotificationRead: (id: string) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }));
      },

      markAllNotificationsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        }));
      },

      addSavedView: (page: string, view: SavedView) => {
        set((state) => ({
          savedViews: {
            ...state.savedViews,
            [page]: [...(state.savedViews[page] ?? []), view],
          },
        }));
      },

      removeSavedView: (page: string, viewId: string) => {
        set((state) => ({
          savedViews: {
            ...state.savedViews,
            [page]: (state.savedViews[page] ?? []).filter(
              (v) => v.id !== viewId
            ),
          },
        }));
      },

      addRecentEntity: (entity: RecentEntity) => {
        set((state) => {
          const filtered = state.recentEntities.filter(
            (e) => !(e.id === entity.id && e.type === entity.type)
          );
          return {
            recentEntities: [entity, ...filtered].slice(0, 10),
          };
        });
      },

      clearRecentEntities: () => {
        set({ recentEntities: [] });
      },
    }),
    {
      name: "helixgrc-ui",
      partialize: (state) => ({
        theme: state.theme,
        density: state.density,
        sidebarCollapsed: state.sidebarCollapsed,
        savedViews: state.savedViews,
        recentEntities: state.recentEntities,
      }),
      onRehydrateStorage: () => {
        return (state) => {
          if (state) {
            const resolved = applyTheme(state.theme);
            state.resolvedTheme = resolved;
            applyDensity(state.density);
          }
        };
      },
    }
  )
);

// System theme listener
if (typeof window !== "undefined") {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", () => {
    const store = useUiStore.getState();
    if (store.theme === "system") {
      const resolved = getSystemTheme();
      applyTheme("system");
      useUiStore.setState({ resolvedTheme: resolved });
    }
  });
}

// Selectors
export const selectUnreadCount = (state: UiState) =>
  state.notifications.filter((n) => !n.read).length;

export const selectNotificationsByDate = (state: UiState) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups: { today: Notification[]; yesterday: Notification[]; earlier: Notification[] } = {
    today: [],
    yesterday: [],
    earlier: [],
  };

  for (const notification of state.notifications) {
    const date = new Date(notification.createdAt);
    if (date >= today) {
      groups.today.push(notification);
    } else if (date >= yesterday) {
      groups.yesterday.push(notification);
    } else {
      groups.earlier.push(notification);
    }
  }

  return groups;
};
