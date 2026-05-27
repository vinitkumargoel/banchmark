// file: src/components/ui/Select.tsx
import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  options: SelectOption[];
  size?: "sm" | "md";
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, size = "md", className, ...rest },
  ref,
) {
  return (
    <div className={cn("relative inline-flex w-full items-center", className)}>
      <select
        ref={ref}
        className={cn(
          "w-full appearance-none rounded-control border border-default bg-surface pl-2.5 pr-7 text-[13px] text-primary transition-colors hover:bg-surface-2",
          size === "sm" ? "h-7" : "h-8",
        )}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 size-3.5 text-tertiary" aria-hidden />
    </div>
  );
});
