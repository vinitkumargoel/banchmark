import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { ID, SavedView } from "../types";

export type Theme = "light" | "dark" | "system";
export type Density = "comfortable" | "compact";

interface RecentEntity {
  id: ID;
  type: string;
  label: string;
  timestamp: string;
}

interface UiState {
  theme: Theme;
  density: Density;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  resolvedTheme: "light" | "dark";
  recentEntities: RecentEntity[];
  savedViews: SavedView[];
}

interface UiActions {
  setTheme: (theme: Theme) => void;
  setDensity: (density: Density) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setResolvedTheme: (theme: "light" | "dark") => void;
  addRecentEntity: (entity: RecentEntity) => void;
  addSavedView: (view: SavedView) => void;
}

type UiStore = UiState & UiActions;

function resolveTheme(theme: Theme): "light" | "dark" {
  if (theme === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return theme;
}

export const useUiStore = create<UiStore>()(
  persist(
    (set) => ({
      theme: "system",
      density: "comfortable",
      sidebarCollapsed: false,
      commandPaletteOpen: false,
      resolvedTheme: resolveTheme("system"),
      recentEntities: [],
      savedViews: [],

      setTheme: (theme) =>
        set({
          theme,
          resolvedTheme: resolveTheme(theme),
        }),

      setDensity: (density) => set({ density }),

      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),

      setResolvedTheme: (resolvedTheme) => set({ resolvedTheme }),

      addRecentEntity: (entity) =>
        set((state) => ({
          recentEntities: [entity, ...state.recentEntities.filter((e) => e.id !== entity.id)].slice(0, 10),
        })),

      addSavedView: (view) =>
        set((state) => ({
          savedViews: [...state.savedViews.filter((v) => v.id !== view.id), view],
        })),
    }),
    {
      name: "helix-ui-store",
      partialize: (state) => ({
        theme: state.theme,
        density: state.density,
        sidebarCollapsed: state.sidebarCollapsed,
        recentEntities: state.recentEntities,
        savedViews: state.savedViews,
      }),
    }
  )
);

export function initializeThemeListener() {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleChange = () => {
    const state = useUiStore.getState();
    if (state.theme === "system") {
      const resolved = mediaQuery.matches ? "dark" : "light";
      useUiStore.setState({ resolvedTheme: resolved });
    }
  };

  mediaQuery.addEventListener("change", handleChange);

  // Apply theme on init
  const state = useUiStore.getState();
  const resolved = state.theme === "system" ? resolveTheme("system") : state.theme;
  useUiStore.setState({ resolvedTheme: resolved });

  return () => mediaQuery.removeEventListener("change", handleChange);
}

export function applyThemeToDOM(theme: "light" | "dark") {
  document.documentElement.setAttribute("data-theme", theme);
}