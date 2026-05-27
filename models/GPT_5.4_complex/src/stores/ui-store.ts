import { create } from "zustand";
import { persist } from "zustand/middleware";
import { seedNotifications, seedSavedViews } from "@/stores/entities-seed";
import type {
  DensityMode,
  ID,
  NotificationItem,
  RecentEntity,
  SavedView,
  ThemeMode,
} from "@/types/domain";

export interface ToastItem {
  id: ID;
  title: string;
  body: string;
  tone: "success" | "info" | "warning" | "error";
}

interface UiState {
  hydrated: boolean;
  theme: ThemeMode;
  resolvedTheme: Exclude<ThemeMode, "system">;
  density: DensityMode;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  openDrawer: string | undefined;
  toasts: ToastItem[];
  notifications: NotificationItem[];
  savedViews: SavedView[];
  recentEntities: RecentEntity[];
  setHydrated: (value: boolean) => void;
  setTheme: (theme: ThemeMode) => void;
  setResolvedTheme: (theme: Exclude<ThemeMode, "system">) => void;
  toggleDensity: () => void;
  toggleSidebar: () => void;
  setPaletteOpen: (open: boolean) => void;
  openDrawerPanel: (drawer: string) => void;
  closeDrawerPanel: () => void;
  pushToast: (toast: Omit<ToastItem, "id">) => void;
  dismissToast: (id: ID) => void;
  markNotificationRead: (id: ID) => void;
  markAllNotificationsRead: () => void;
  saveView: (view: SavedView) => void;
  rememberEntity: (entity: RecentEntity) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      hydrated: false,
      theme: "system",
      resolvedTheme: "light",
      density: "comfortable",
      sidebarCollapsed: false,
      commandPaletteOpen: false,
      openDrawer: undefined,
      toasts: [],
      notifications: seedNotifications,
      savedViews: seedSavedViews,
      recentEntities: [],
      setHydrated(value) {
        set({ hydrated: value });
      },
      setTheme(theme) {
        set({ theme });
      },
      setResolvedTheme(theme) {
        set({ resolvedTheme: theme });
      },
      toggleDensity() {
        set((state) => ({
          density: state.density === "comfortable" ? "compact" : "comfortable",
        }));
      },
      toggleSidebar() {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
      },
      setPaletteOpen(commandPaletteOpen) {
        set({ commandPaletteOpen });
      },
      openDrawerPanel(openDrawer) {
        set({ openDrawer });
      },
      closeDrawerPanel() {
        set({ openDrawer: undefined });
      },
      pushToast(toast) {
        set((state) => ({
          toasts: [{ ...toast, id: `toast-${Date.now()}` }, ...state.toasts].slice(0, 3),
        }));
      },
      dismissToast(id) {
        set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }));
      },
      markNotificationRead(id) {
        set((state) => ({
          notifications: state.notifications.map((item) => (item.id === id ? { ...item, read: true } : item)),
        }));
      },
      markAllNotificationsRead() {
        set((state) => ({
          notifications: state.notifications.map((item) => ({ ...item, read: true })),
        }));
      },
      saveView(view) {
        set((state) => ({ savedViews: [...state.savedViews, view] }));
      },
      rememberEntity(entity) {
        set((state) => ({
          recentEntities: [entity, ...state.recentEntities.filter((item) => item.id !== entity.id)].slice(0, 5),
        }));
      },
    }),
    {
      name: "helixgrc-ui",
      partialize(state) {
        return {
          theme: state.theme,
          resolvedTheme: state.resolvedTheme,
          density: state.density,
          sidebarCollapsed: state.sidebarCollapsed,
          savedViews: state.savedViews,
          recentEntities: state.recentEntities,
        };
      },
      onRehydrateStorage() {
        return (state) => {
          state?.setHydrated(true);
        };
      },
    },
  ),
);

export const useNotificationsStore = <T,>(selector: (state: UiState) => T) => useUiStore(selector);
