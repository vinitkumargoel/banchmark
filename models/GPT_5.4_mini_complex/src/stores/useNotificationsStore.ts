import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ISO, ID } from "@/types";

export interface NotificationItem {
  id: ID;
  title: string;
  body: string;
  createdAt: ISO;
  read: boolean;
}

interface NotificationsState {
  items: NotificationItem[];
  unreadCount: number;
  addNotification: (item: NotificationItem) => void;
  markRead: (id: ID) => void;
  markAllRead: () => void;
  seedNotifications: (items: NotificationItem[]) => void;
}

export const useNotificationsStore = create<NotificationsState>()(
  persist(
    (set, get) => ({
      items: [],
      unreadCount: 0,
      addNotification: (item) =>
        set((state) => {
          const items = [item, ...state.items];
          return { items, unreadCount: items.filter((entry) => !entry.read).length };
        }),
      markRead: (id) =>
        set((state) => {
          const items = state.items.map((item) => (item.id === id ? { ...item, read: true } : item));
          return { items, unreadCount: items.filter((entry) => !entry.read).length };
        }),
      markAllRead: () =>
        set((state) => {
          const items = state.items.map((item) => ({ ...item, read: true }));
          return { items, unreadCount: 0 };
        }),
      seedNotifications: (items) =>
        set(() => ({ items, unreadCount: items.filter((entry) => !entry.read).length })),
    }),
    {
      name: "helixgrc-notifications",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectUnreadNotificationCount = (state: NotificationsState): number => state.unreadCount;
