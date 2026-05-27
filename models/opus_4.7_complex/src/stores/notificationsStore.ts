// file: src/stores/notificationsStore.ts
import { create } from "zustand";
import { dataset } from "@/data/dataset";
import type { Notification } from "@/types/notifications";

interface NotificationsState {
  notifications: Notification[];
  markRead: (id: string) => void;
  markAllRead: () => void;
}

export const useNotificationsStore = create<NotificationsState>((set) => ({
  notifications: dataset.notifications,
  markRead: (id) => set((s) => ({ notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
  markAllRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
}));

export const selectUnreadCount = (s: NotificationsState): number =>
  s.notifications.reduce((acc, n) => acc + (n.read ? 0 : 1), 0);
