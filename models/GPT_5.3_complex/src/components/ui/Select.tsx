import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { baseControl, cn } from "./helpers";

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select className={cn(baseControl, "h-9 w-full appearance-none px-3 pr-8 text-sm", className)} {...props}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-2.5 h-4 w-4 text-[var(--text-tertiary)]" />
    </div>
  );
}
