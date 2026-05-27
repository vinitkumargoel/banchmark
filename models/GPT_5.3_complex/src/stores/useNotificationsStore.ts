import { create } from "zustand";
import { notificationSeed } from "../data";
import type { NotificationItem } from "../types";

interface NotificationsState {
  items: NotificationItem[];
  markRead: (id: string) => void;
  markAllRead: () => void;
  addNotification: (item: NotificationItem) => void;
}

export const useNotificationsStore = create<NotificationsState>((set) => ({
  items: notificationSeed,
  markRead: (id) => {
    set((state) => ({
      items: state.items.map((item) => (item.id === id ? { ...item, read: true } : item))
    }));
  },
  markAllRead: () => {
    set((state) => ({
      items: state.items.map((item) => ({ ...item, read: true }))
    }));
  },
  addNotification: (item) => {
    set((state) => ({ items: [item, ...state.items].slice(0, 25) }));
  }
}));
