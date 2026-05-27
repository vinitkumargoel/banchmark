import type { NotificationItem } from "../types";
import { makeDate } from "./seed";

export const notificationSeed: NotificationItem[] = [
  {
    id: "NTF-001",
    title: "Evidence expiring soon",
    body: "24 evidence items are due in the next 30 days.",
    createdAt: makeDate(-1),
    read: false,
    severity: "warning"
  },
  {
    id: "NTF-002",
    title: "Audit finding updated",
    body: "SOC 2 Type II finding moved to in progress.",
    createdAt: makeDate(-1),
    read: false,
    severity: "info"
  },
  {
    id: "NTF-003",
    title: "Policy approved",
    body: "Access Control Policy v3.0 is approved.",
    createdAt: makeDate(-2),
    read: true,
    severity: "success"
  },
  {
    id: "NTF-004",
    title: "Risk escalated",
    body: "Residual risk score increased for RSK-3102.",
    createdAt: makeDate(-4),
    read: false,
    severity: "error"
  }
];
