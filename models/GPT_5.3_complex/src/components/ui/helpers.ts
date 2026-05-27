import clsx from "clsx";

export function cn(...args: Array<string | false | null | undefined>): string {
  return clsx(args);
}

export const baseControl =
  "rounded-[var(--radius-input)] border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-2";
