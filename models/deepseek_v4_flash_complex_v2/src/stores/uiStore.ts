/* file: src/stores/uiStore.ts */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark' | 'system';
export type Density = 'compact' | 'comfortable';

export interface Toast {
  id: string;
  variant: 'success' | 'info' | 'warning' | 'error';
  message: string;
  createdAt: number;
}

export interface SavedView {
  id: string;
  name: string;
  filters: Record<string, unknown>;
}

export interface RecentEntity {
  id: string;
  type: string;
  label: string;
  visitedAt: number;
}

export interface UiState {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  density: Density;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  openDrawer: string | null;
  toasts: Toast[];
  notifications: { id: string; read: boolean; message: string; createdAt: number }[];
  savedViews: Record<string, SavedView[]>;
  recentEntities: RecentEntity[];

  setTheme: (theme: Theme) => void;
  setDensity: (density: Density) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setOpenDrawer: (drawer: string | null) => void;
  addToast: (toast: Omit<Toast, 'id' | 'createdAt'>) => void;
  removeToast: (id: string) => void;
  addNotification: (notification: { message: string }) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addRecentEntity: (entity: { id: string; type: string; label: string }) => void;
  addSavedView: (page: string, view: SavedView) => void;
}

function getResolvedTheme(theme: Theme): 'light' | 'dark' {
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return theme;
}

function applyTheme(theme: Theme): void {
  const resolved = getResolvedTheme(theme);
  document.documentElement.setAttribute('data-theme', resolved);
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => {
      // Apply initial theme on store creation
      const initialTheme: Theme = 'light';
      applyTheme(initialTheme);

      // Listen for system theme changes
      if (typeof window !== 'undefined') {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
          const state = useUiStore.getState();
          if (state.theme === 'system') {
            applyTheme('system');
            set({ resolvedTheme: getResolvedTheme('system') });
          }
        });
      }

      return {
        theme: initialTheme,
        resolvedTheme: 'light',
        density: 'comfortable',
        sidebarCollapsed: false,
        commandPaletteOpen: false,
        openDrawer: null,
        toasts: [],
        notifications: [
          { id: 'n1', read: false, message: 'SOC 2 Type II audit begins in 2 weeks', createdAt: Date.now() - 3600000 },
          { id: 'n2', read: false, message: '3 controls marked as failing', createdAt: Date.now() - 7200000 },
          { id: 'n3', read: true, message: 'Evidence item "AWS IAM review" needs renewal', createdAt: Date.now() - 86400000 },
        ],
        savedViews: {},
        recentEntities: [],

        setTheme: (theme) => {
          applyTheme(theme);
          set({ theme, resolvedTheme: getResolvedTheme(theme) });
        },

        setDensity: (density) => {
          document.documentElement.setAttribute('data-density', density);
          set({ density });
        },

        toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
        setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

        setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
        setOpenDrawer: (drawer) => set({ openDrawer: drawer }),

        addToast: (toast) => {
          const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          const newToast: Toast = { ...toast, id, createdAt: Date.now() };
          set((s) => {
            const toasts = [...s.toasts, newToast].slice(-3);
            return { toasts };
          });
          setTimeout(() => {
            useUiStore.getState().removeToast(id);
          }, 4000);
        },

        removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

        addNotification: (notification) => {
          const id = `notif-${Date.now()}`;
          set((s) => ({
            notifications: [{ id, read: false, message: notification.message, createdAt: Date.now() }, ...s.notifications],
          }));
        },

        markNotificationRead: (id) => set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),

        markAllNotificationsRead: () => set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),

        addRecentEntity: (entity) => set((s) => {
          const filtered = s.recentEntities.filter((e) => e.id !== entity.id);
          return { recentEntities: [{ ...entity, visitedAt: Date.now() }, ...filtered].slice(0, 10) };
        }),

        addSavedView: (page, view) => set((s) => ({
          savedViews: { ...s.savedViews, [page]: [...(s.savedViews[page] || []), view] },
        })),
      };
    },
    {
      name: 'helixgrc-ui',
      partialize: (state) => ({
        theme: state.theme,
        density: state.density,
        sidebarCollapsed: state.sidebarCollapsed,
        savedViews: state.savedViews,
        recentEntities: state.recentEntities,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme);
          document.documentElement.setAttribute('data-density', state.density);
        }
      },
    },
  ),
);