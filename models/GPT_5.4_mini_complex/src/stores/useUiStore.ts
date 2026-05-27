import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Density, ResolvedTheme, SavedView, ThemeMode, ID } from "@/types";
import { createSeedSavedViews } from "@/data/savedViews";

export interface ToastItem {
  id: ID;
  title: string;
  description?: string;
  tone: "success" | "info" | "warning" | "error";
}

export interface RecentEntityItem {
  id: ID;
  entityType: string;
  label: string;
  href: string;
}

interface UiState {
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  density: Density;
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;
  commandPaletteOpen: boolean;
  notificationsOpen: boolean;
  helpOpen: boolean;
  toasts: ToastItem[];
  recentEntities: RecentEntityItem[];
  searchHistory: string[];
  savedViews: Record<string, SavedView[]>;
  setTheme: (theme: ThemeMode) => void;
  setResolvedTheme: (theme: ResolvedTheme) => void;
  setDensity: (density: Density) => void;
  toggleDensity: () => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSidebarMobileOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setNotificationsOpen: (open: boolean) => void;
  setHelpOpen: (open: boolean) => void;
  addToast: (toast: ToastItem) => void;
  dismissToast: (id: ID) => void;
  pushRecentEntity: (entity: RecentEntityItem) => void;
  pushSearchHistory: (query: string) => void;
  addSavedView: (page: string, view: SavedView) => void;
};

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: "system",
      resolvedTheme: "light",
      density: "comfortable",
      sidebarCollapsed: false,
      sidebarMobileOpen: false,
      commandPaletteOpen: false,
      notificationsOpen: false,
      helpOpen: false,
      toasts: [],
      recentEntities: [],
      searchHistory: [],
      savedViews: createSeedSavedViews(),
      setTheme: (theme) => set({ theme }),
      setResolvedTheme: (resolvedTheme) => set({ resolvedTheme }),
      setDensity: (density) => set({ density }),
      toggleDensity: () => set((state) => ({ density: state.density === "comfortable" ? "compact" : "comfortable" })),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      setSidebarMobileOpen: (sidebarMobileOpen) => set({ sidebarMobileOpen }),
      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
      setNotificationsOpen: (notificationsOpen) => set({ notificationsOpen }),
      setHelpOpen: (helpOpen) => set({ helpOpen }),
      addToast: (toast) =>
        set((state) => ({ toasts: [toast, ...state.toasts].slice(0, 3) })),
      dismissToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
      pushRecentEntity: (entity) =>
        set((state) => ({
          recentEntities: [entity, ...state.recentEntities.filter((item) => item.id !== entity.id)].slice(0, 5),
        })),
      pushSearchHistory: (query) =>
        set((state) => ({
          searchHistory: [query, ...state.searchHistory.filter((entry) => entry !== query)].slice(0, 20),
        })),
      addSavedView: (page, view) =>
        set((state) => ({
          savedViews: {
            ...state.savedViews,
            [page]: [view, ...(state.savedViews[page] ?? [])],
          },
        })),
    }),
    {
      name: "helixgrc-ui",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        density: state.density,
        sidebarCollapsed: state.sidebarCollapsed,
        recentEntities: state.recentEntities,
        savedViews: state.savedViews,
        searchHistory: state.searchHistory,
      }),
    },
  ),
);

export const selectTheme = (state: UiState): ThemeMode => state.theme;
