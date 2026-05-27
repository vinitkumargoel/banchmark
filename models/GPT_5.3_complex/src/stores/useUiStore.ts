import { create } from "zustand";
import { persist } from "zustand/middleware";
import { savedViewSeed } from "../data";
import type { DensityMode, ThemeMode } from "../types";

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  variant: "success" | "info" | "warning" | "error";
}

export interface SavedView {
  id: string;
  page: string;
  name: string;
  filters: Record<string, string>;
}

interface UiState {
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  density: DensityMode;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  openDrawer: string | null;
  searchHistory: string[];
  recentEntities: string[];
  lastSelection: string | null;
  toasts: ToastItem[];
  savedViews: SavedView[];
  setTheme: (theme: ThemeMode) => void;
  setResolvedTheme: (theme: "light" | "dark") => void;
  toggleDensity: () => void;
  toggleSidebar: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setOpenDrawer: (drawer: string | null) => void;
  addToast: (item: Omit<ToastItem, "id">) => void;
  dismissToast: (id: string) => void;
  addSavedView: (item: SavedView) => void;
  addRecentEntity: (id: string) => void;
  addSearchHistory: (term: string) => void;
  setLastSelection: (value: string) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: "system",
      resolvedTheme: "light",
      density: "comfortable",
      sidebarCollapsed: false,
      commandPaletteOpen: false,
      openDrawer: null,
      searchHistory: [],
      recentEntities: [],
      lastSelection: null,
      toasts: [],
      savedViews: savedViewSeed,
      setTheme: (theme) => set({ theme }),
      setResolvedTheme: (resolvedTheme) => set({ resolvedTheme }),
      toggleDensity: () => {
        const next = get().density === "comfortable" ? "compact" : "comfortable";
        set({ density: next });
      },
      toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),
      setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
      setOpenDrawer: (drawer) => set({ openDrawer: drawer }),
      addToast: (item) => {
        const id = `toast-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
        set({ toasts: [...get().toasts, { id, ...item }].slice(-3) });
      },
      dismissToast: (id) => set({ toasts: get().toasts.filter((item) => item.id !== id) }),
      addSavedView: (item) => set({ savedViews: [...get().savedViews, item] }),
      addRecentEntity: (id) => {
        const deduped = [id, ...get().recentEntities.filter((item) => item !== id)];
        set({ recentEntities: deduped.slice(0, 5) });
      },
      addSearchHistory: (term) => {
        if (!term.trim()) {
          return;
        }
        const deduped = [term, ...get().searchHistory.filter((item) => item !== term)];
        set({ searchHistory: deduped.slice(0, 12) });
      },
      setLastSelection: (value) => set({ lastSelection: value })
    }),
    {
      name: "helix-ui",
      partialize: (state) => ({
        theme: state.theme,
        density: state.density,
        sidebarCollapsed: state.sidebarCollapsed,
        savedViews: state.savedViews,
        recentEntities: state.recentEntities,
        searchHistory: state.searchHistory,
        lastSelection: state.lastSelection
      })
    }
  )
);
