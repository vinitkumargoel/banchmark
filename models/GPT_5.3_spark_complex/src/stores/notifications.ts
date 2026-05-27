import { create } from 'zustand';
import type { ID, Notification, NotificationType } from '@/types/domain';

export interface NotificationState {
  notifications: Notification[];
  addNotification: (message: string, entityType: string, entityId: ID, type?: NotificationType) => void;
  markRead: (id: ID) => void;
  markAllRead: () => void;
  unreadCount: () => number;
  clearAll: () => void;
}

export const useNotificationsStore = create<NotificationState>((set, get) => ({
  notifications: [],
  addNotification: (message, entityType, entityId) =>
    set((state) => ({
      notifications: [
        {
          id: `note-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
          createdAt: new Date().toISOString(),
          message,
          entityType,
          entityId,
          read: false,
        },
        ...state.notifications,
      ],
    })),
  markRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    })),
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((notification) => ({ ...notification, read: true })),
    })),
  unreadCount: () => get().notifications.filter((notification) => !notification.read).length,
  clearAll: () => set({ notifications: [] }),
}));
