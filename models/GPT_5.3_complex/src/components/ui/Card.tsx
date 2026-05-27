import type { HTMLAttributes } from "react";
import { cn } from "./helpers";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("card", className)} {...props} />;
}
