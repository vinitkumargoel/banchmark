import { daysAgo } from "@/lib/date";
import { makeId } from "@/data/shared";
import type { NotificationItem } from "@/types/domain";

export function buildNotifications() {
  return Array.from({ length: 10 }, (_, index) => ({
    id: makeId("ntf", index + 1),
    title: index % 2 === 0 ? "Evidence expiring soon" : "New audit finding assigned",
    body: index % 2 === 0 ? "Five evidence items need refresh in the next 14 days." : "A remediation owner is required before the report readout.",
    createdAt: daysAgo(index),
    read: index > 3,
  })) satisfies NotificationItem[];
}
