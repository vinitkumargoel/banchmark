// file: src/lib/cn.ts
import { clsx, type ClassValue } from "clsx";

/** Conditional className join. Thin wrapper over clsx for ergonomics + intent. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
