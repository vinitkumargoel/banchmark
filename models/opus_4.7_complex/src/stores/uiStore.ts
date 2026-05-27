// file: src/stores/uiStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemePref = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";
export type Density = "comfortable" | "compact";

interface UiState {
  theme: ThemePref;
  resolvedTheme: ResolvedTheme;
  density: Density;
  sidebarCollapsed: boolean;
  mobileNavOpen: boolean;
  commandPaletteOpen: boolean;
  shortcutsOpen: boolean;
  /** Set true once persisted state has rehydrated, to gate first-paint logic. */
  hydrated: boolean;

  setTheme: (theme: ThemePref) => void;
  cycleTheme: () => void;
  setDensity: (density: Density) => void;
  toggleDensity: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;
  setMobileNavOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setShortcutsOpen: (open: boolean) => void;
}

const STORAGE_KEY = "helixgrc-ui";

function systemPrefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function resolve(theme: ThemePref): ResolvedTheme {
  if (theme === "system") return systemPrefersDark() ? "dark" : "light";
  return theme;
}

/** Mirror resolved theme + density onto <html> so CSS variables switch. */
function applyDom(resolved: ResolvedTheme, density: Density): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", resolved);
  root.setAttribute("data-density", density);
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: "system",
      resolvedTheme: resolve("system"),
      density: "comfortable",
      sidebarCollapsed: false,
      mobileNavOpen: false,
      commandPaletteOpen: false,
      shortcutsOpen: false,
      hydrated: false,

      setTheme: (theme) => {
        const resolvedTheme = resolve(theme);
        applyDom(resolvedTheme, get().density);
        set({ theme, resolvedTheme });
      },
      cycleTheme: () => {
        const order: ThemePref[] = ["light", "dark", "system"];
        const next = order[(order.indexOf(get().theme) + 1) % order.length] ?? "system";
        get().setTheme(next);
      },
      setDensity: (density) => {
        applyDom(get().resolvedTheme, density);
        set({ density });
      },
      toggleDensity: () =>
        get().setDensity(get().density === "comfortable" ? "compact" : "comfortable"),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
      setShortcutsOpen: (shortcutsOpen) => set({ shortcutsOpen }),
    }),
    {
      name: STORAGE_KEY,
      partialize: (s) => ({
        theme: s.theme,
        density: s.density,
        sidebarCollapsed: s.sidebarCollapsed,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        const resolvedTheme = resolve(state.theme);
        applyDom(resolvedTheme, state.density);
        state.resolvedTheme = resolvedTheme;
        state.hydrated = true;
      },
    },
  ),
);

/** Register the system-theme listener once; returns an unsubscribe fn. */
export function initSystemThemeListener(): () => void {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => {
    const { theme, setTheme } = useUiStore.getState();
    if (theme === "system") setTheme("system");
  };
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
