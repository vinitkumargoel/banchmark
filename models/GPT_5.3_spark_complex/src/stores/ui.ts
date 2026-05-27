import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { ThemeMode, DensityMode, ID } from '@/types/domain';

export interface SavedView {
  id: string;
  scope: string;
  name: string;
  filters: Record<string, string | string[]>;
}

export interface UiState {
  theme: ThemeMode;
  resolvedTheme: 'light' | 'dark';
  density: DensityMode;
  sidebarCollapsed: boolean;
  isMobileSidebarOpen: boolean;
  commandPaletteOpen: boolean;
  openDrawer: string | null;
  openModal: string | null;
  savedViews: Record<string, SavedView[]>;
  recentEntities: { id: ID; type: string; label: string }[];
  addRecentEntity: (entity: { id: ID; type: string; label: string }) => void;
  clearRecentEntities: () => void;
  setTheme: (theme: ThemeMode) => void;
  setDensity: (density: DensityMode) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (value: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;
  setOpenDrawer: (value: string | null) => void;
  setOpenModal: (value: string | null) => void;
  setResolvedTheme: (theme: 'light' | 'dark') => void;
  setSavedViews: (scope: string, views: SavedView[]) => void;
}

const syncTheme = (theme: ThemeMode, fallback: 'light' | 'dark') => {
  if (theme === 'system') {
    const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    return prefers;
  }
  return theme;
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: 'system',
      resolvedTheme: 'light',
      density: 'comfortable',
      sidebarCollapsed: false,
      isMobileSidebarOpen: false,
      commandPaletteOpen: false,
      openDrawer: null,
      openModal: null,
      savedViews: {
        controls: [
          {
            id: 'all',
            scope: 'controls',
            name: 'All',
            filters: { status: [], owner: [] },
          },
          {
            id: 'my-controls',
            scope: 'controls',
            name: 'My controls',
            filters: { owner: ['person-01'] },
          },
        ],
        risks: [{ id: 'all', scope: 'risks', name: 'All', filters: {} }],
        vendors: [{ id: 'all', scope: 'vendors', name: 'All', filters: {} }],
      },
      recentEntities: [],
      addRecentEntity: (entity) =>
        set((state) => {
          const filtered = [entity, ...state.recentEntities.filter((item) => item.id !== entity.id)];
          return { recentEntities: filtered.slice(0, 5) };
        }),
      clearRecentEntities: () => set({ recentEntities: [] }),
      setTheme: (theme) =>
        set((state) => {
          const resolved = syncTheme(theme, state.resolvedTheme);
          document.documentElement.dataset.theme = resolved;
          return { theme, resolvedTheme: resolved };
        }),
      setDensity: (density) => set({ density }),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarOpen: (value) => set({ isMobileSidebarOpen: value }),
      setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
      toggleCommandPalette: () => set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
      setOpenDrawer: (value) => set({ openDrawer: value }),
      setOpenModal: (value) => set({ openModal: value }),
      setResolvedTheme: (theme) => {
        document.documentElement.dataset.theme = theme;
        return { resolvedTheme: theme };
      },
      setSavedViews: (scope, views) =>
        set((state) => ({
          savedViews: {
            ...state.savedViews,
            [scope]: views,
          },
        })),
    }),
    {
      name: 'helixgrc-ui',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        density: state.density,
        sidebarCollapsed: state.sidebarCollapsed,
        savedViews: state.savedViews,
        recentEntities: state.recentEntities,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) {
          return;
        }
        state.setResolvedTheme(syncTheme(state.theme, 'light'));
      },
    },
  ),
);

export function initThemeSystemListeners() {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const update = () => {
    const ui = useUiStore.getState();
    if (ui.theme !== 'system') {
      return;
    }
    ui.setResolvedTheme(media.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = media.matches ? 'dark' : 'light';
  };
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
