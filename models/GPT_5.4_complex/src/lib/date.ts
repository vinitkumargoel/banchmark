import { addDays, addHours, formatISO, startOfDay, subDays } from "date-fns";

const anchor = startOfDay(new Date("2026-05-26T09:00:00.000Z"));

export function daysFromNow(days: number, hours = 0) {
  return formatISO(addHours(addDays(anchor, days), hours));
}

export function daysAgo(days: number, hours = 0) {
  return formatISO(addHours(subDays(anchor, days), hours));
}

export function nowIso() {
  return formatISO(anchor);
}
