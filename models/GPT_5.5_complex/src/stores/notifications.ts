import { create } from "zustand";
import type { ID, Notification } from "../types/domain";
import { iso } from "../data/helpers";

type NotificationsState = {
  notifications: Notification[];
  markRead: (id: ID) => void;
  markAllRead: () => void;
};

export const useNotificationsStore = create<NotificationsState>((set) => ({
  notifications: [
    { id: "nt-1", title: "Evidence expires soon", body: "25 evidence items are due in the next 30 days.", createdAt: iso(0), read: false, entityType: "evidence", entityId: "EVD-01000" },
    { id: "nt-2", title: "SOC 2 auditor request", body: "Kite Assurance requested access review samples.", createdAt: iso(-1), read: false, entityType: "audit", entityId: "AUD-001" },
    { id: "nt-3", title: "Risk treatment updated", body: "Cloud storage bucket policy drift moved to mitigating.", createdAt: iso(-4), read: true, entityType: "risk", entityId: "RSK-0303" },
  ],
  markRead: (id) => set((state) => ({ notifications: state.notifications.map((item) => item.id === id ? { ...item, read: true } : item) })),
  markAllRead: () => set((state) => ({ notifications: state.notifications.map((item) => ({ ...item, read: true })) })),
}));
