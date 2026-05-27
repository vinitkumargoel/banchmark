import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { EntityType, ID, SavedView } from "../types/domain";

export type ThemeMode = "light" | "dark" | "system";
export type Density = "comfortable" | "compact";
export type DrawerRef = { type: "control" | "risk" | "person" | "training"; id: ID } | null;
export type ToastKind = "success" | "info" | "warning" | "error";
export type ToastMessage = { id: ID; kind: ToastKind; title: string; body?: string };
export type RecentEntity = { id: ID; type: EntityType; label: string; path: string };

type RiskDraft = {
  title: string;
  frameworkKey: string;
  ownerId: string;
  likelihood: number;
  impact: number;
  treatment: "mitigate" | "accept" | "transfer" | "avoid";
  treatmentPlan: string;
};

type UiState = {
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  density: Density;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  openDrawer: DrawerRef;
  savedViews: SavedView[];
  recentEntities: RecentEntity[];
  searchHistory: string[];
  lastSelection: string;
  toasts: ToastMessage[];
  riskDraft: RiskDraft;
  setTheme: (theme: ThemeMode) => void;
  setResolvedTheme: (theme: "light" | "dark") => void;
  toggleDensity: () => void;
  toggleSidebar: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setOpenDrawer: (drawer: DrawerRef) => void;
  addSavedView: (view: SavedView) => void;
  addRecentEntity: (entity: RecentEntity) => void;
  addSearchHistory: (query: string) => void;
  setLastSelection: (selection: string) => void;
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: ID) => void;
  updateRiskDraft: (draft: Partial<RiskDraft>) => void;
  clearRiskDraft: () => void;
};

const emptyRiskDraft: RiskDraft = {
  title: "",
  frameworkKey: "soc2",
  ownerId: "PER-001",
  likelihood: 3,
  impact: 3,
  treatment: "mitigate",
  treatmentPlan: "",
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: "system",
      resolvedTheme: "light",
      density: "comfortable",
      sidebarCollapsed: false,
      commandPaletteOpen: false,
      openDrawer: null,
      savedViews: [
        { id: "sv-controls-failing", page: "controls", name: "Failing evidence owners", query: "status=failing" },
        { id: "sv-risks-high", page: "risks", name: "High residual risks", query: "severity=high" },
      ],
      recentEntities: [],
      searchHistory: [],
      lastSelection: "",
      toasts: [],
      riskDraft: emptyRiskDraft,
      setTheme: (theme) => set({ theme }),
      setResolvedTheme: (resolvedTheme) => set({ resolvedTheme }),
      toggleDensity: () => set((state) => ({ density: state.density === "comfortable" ? "compact" : "comfortable" })),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
      setOpenDrawer: (openDrawer) => set({ openDrawer }),
      addSavedView: (view) => set((state) => ({ savedViews: [...state.savedViews, view] })),
      addRecentEntity: (entity) => set((state) => ({
        recentEntities: [entity, ...state.recentEntities.filter((item) => item.id !== entity.id)].slice(0, 5),
      })),
      addSearchHistory: (query) => set((state) => ({ searchHistory: [query, ...state.searchHistory.filter((item) => item !== query)].slice(0, 20) })),
      setLastSelection: (lastSelection) => set({ lastSelection }),
      addToast: (toast) => set((state) => ({ toasts: [{ id: `toast-${Date.now()}`, ...toast }, ...state.toasts].slice(0, 3) })),
      dismissToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
      updateRiskDraft: (draft) => set((state) => ({ riskDraft: { ...state.riskDraft, ...draft } })),
      clearRiskDraft: () => set({ riskDraft: emptyRiskDraft }),
    }),
    {
      name: "helix-ui",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        density: state.density,
        sidebarCollapsed: state.sidebarCollapsed,
        savedViews: state.savedViews,
        recentEntities: state.recentEntities,
        searchHistory: state.searchHistory,
        lastSelection: state.lastSelection,
        riskDraft: state.riskDraft,
      }),
    }
  )
);
