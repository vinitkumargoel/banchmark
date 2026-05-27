// file: src/lib/format.ts
import { differenceInCalendarDays, format, formatDistanceToNowStrict, parseISO } from "date-fns";
import type { ISO } from "@/types/core";

const toDate = (iso: ISO | Date): Date => (iso instanceof Date ? iso : parseISO(iso));

/** "3d ago", "in 5 months". */
export function relativeTime(iso: ISO): string {
  return formatDistanceToNowStrict(toDate(iso), { addSuffix: true });
}

/** "24 May 2026". */
export function formatDate(iso: ISO | null): string {
  if (!iso) return "—";
  return format(toDate(iso), "d MMM yyyy");
}

/** "24 May". */
export function formatShortDate(iso: ISO): string {
  return format(toDate(iso), "d MMM");
}

/** "24 May 2026, 14:08". */
export function formatDateTime(iso: ISO): string {
  return format(toDate(iso), "d MMM yyyy, HH:mm");
}

/** Whole days from now until `iso` (negative = past). */
export function daysUntil(iso: ISO): number {
  return differenceInCalendarDays(toDate(iso), new Date());
}

/** Renewal/due relative tag, e.g. "Renews in 23 days" / "Overdue by 3 days". */
export function dueTag(iso: ISO, verb = "Due"): string {
  const d = daysUntil(iso);
  if (d === 0) return `${verb} today`;
  if (d > 0) return `${verb} in ${d} day${d === 1 ? "" : "s"}`;
  const abs = Math.abs(d);
  return `Overdue by ${abs} day${abs === 1 ? "" : "s"}`;
}

export function currency(n: number, fractionDigits = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: fractionDigits,
  }).format(n);
}

export function compactNumber(n: number): string {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);
}

export function pct(value: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((value / total) * 100);
}

/** "+12%" / "−4%" delta label. */
export function deltaLabel(delta: number): string {
  const sign = delta > 0 ? "+" : delta < 0 ? "−" : "";
  return `${sign}${Math.abs(delta)}%`;
}
