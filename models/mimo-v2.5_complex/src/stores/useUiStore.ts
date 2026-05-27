import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark' | 'system';
export type Density = 'comfortable' | 'compact';

interface Toast {
  id: string;
  variant: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  entityType?: string;
  entityId?: string;
}

interface SavedView {
  id: string;
  name: string;
  pageId: string;
  filters: Record<string, string>;
}

interface RecentEntity {
  id: string;
  type: string;
  name: string;
  path: string;
  visitedAt: string;
}

interface UiState {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  density: Density;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  openDrawer: string | null;
  toasts: Toast[];
  notifications: Notification[];
  savedViews: SavedView[];
  recentEntities: RecentEntity[];
}

interface UiActions {
  setTheme: (theme: Theme) => void;
  resolveTheme: () => void;
  setDensity: (density: Density) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setOpenDrawer: (drawer: string | null) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addSavedView: (view: Omit<SavedView, 'id'>) => void;
  removeSavedView: (id: string) => void;
  addRecentEntity: (entity: Omit<RecentEntity, 'visitedAt'>) => void;
}

function resolveThemeValue(theme: Theme): 'light' | 'dark' {
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return theme;
}

let mediaQuery: MediaQueryList | null = null;
let mediaHandler: ((e: MediaQueryListEvent) => void) | null = null;

function setupSystemThemeListener(setTheme: (t: Theme) => void) {
  if (typeof window === 'undefined') return;
  if (mediaQuery && mediaHandler) {
    mediaQuery.removeEventListener('change', mediaHandler);
  }
  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaHandler = () => {
    const stored = JSON.parse(localStorage.getItem('helixgrc-ui') || '{}');
    const currentTheme = stored.state?.theme as Theme | undefined;
    if (currentTheme === 'system' || !currentTheme) {
      setTheme('system');
    }
  };
  mediaQuery.addEventListener('change', mediaHandler);
}

export const useUiStore = create<UiState & UiActions>()(
  persist(
    (set, get) => ({
      theme: 'system',
      resolvedTheme: 'light',
      density: 'comfortable',
      sidebarCollapsed: false,
      commandPaletteOpen: false,
      openDrawer: null,
      toasts: [],
      notifications: [],
      savedViews: [],
      recentEntities: [],

      setTheme: (theme) => {
        set({ theme });
        const resolved = resolveThemeValue(theme);
        set({ resolvedTheme: resolved });
        document.documentElement.setAttribute('data-theme', resolved);
        if (theme === 'system') {
          setupSystemThemeListener(get().setTheme);
        }
      },

      resolveTheme: () => {
        const { theme } = get();
        const resolved = resolveThemeValue(theme);
        set({ resolvedTheme: resolved });
        document.documentElement.setAttribute('data-theme', resolved);
      },

      setDensity: (density) => {
        set({ density });
        document.documentElement.setAttribute('data-density', density);
      },

      toggleSidebar: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
      },

      setSidebarCollapsed: (collapsed) => {
        set({ sidebarCollapsed: collapsed });
      },

      setCommandPaletteOpen: (open) => {
        set({ commandPaletteOpen: open });
      },

      setOpenDrawer: (drawer) => {
        set({ openDrawer: drawer });
      },

      addToast: (toast) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
        set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
        setTimeout(() => {
          get().removeToast(id);
        }, 4000);
      },

      removeToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },

      addNotification: (notification) => {
        const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
        set((state) => ({
          notifications: [
            { ...notification, id, read: false, createdAt: new Date().toISOString() },
            ...state.notifications,
          ],
        }));
      },

      markNotificationRead: (id) => {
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

      addSavedView: (view) => {
        const id = `view-${Date.now()}`;
        set((state) => ({
          savedViews: [...state.savedViews, { ...view, id }],
        }));
      },

      removeSavedView: (id) => {
        set((state) => ({
          savedViews: state.savedViews.filter((v) => v.id !== id),
        }));
      },

      addRecentEntity: (entity) => {
        const entry = { ...entity, visitedAt: new Date().toISOString() };
        set((state) => {
          const filtered = state.recentEntities.filter(
            (e) => !(e.id === entity.id && e.type === entity.type)
          );
          return { recentEntities: [entry, ...filtered].slice(0, 10) };
        });
      },
    }),
    {
      name: 'helixgrc-ui',
      partialize: (state) => ({
        theme: state.theme,
        density: state.density,
        sidebarCollapsed: state.sidebarCollapsed,
        savedViews: state.savedViews,
        recentEntities: state.recentEntities,
      }),
    }
  )
);
