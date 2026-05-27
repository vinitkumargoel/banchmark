import { format, formatDistanceToNowStrict } from "date-fns";

export function formatDate(value: string, pattern = "MMM d, yyyy") {
  return format(new Date(value), pattern);
}

export function formatRelative(value: string) {
  return `${formatDistanceToNowStrict(new Date(value), { addSuffix: true })}`;
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function titleFromSlug(value: string) {
  return value
    .split(/[-_]/g)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
