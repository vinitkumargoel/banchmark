import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface Option {
  label: string;
  value: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: Option[];
}

export function Select({ className, options, ...props }: SelectProps) {
  return (
    <label className="relative block">
      <select
        className={cn(
          "focus-ring h-9 w-full appearance-none rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--bg-surface)] px-3 pr-8 text-sm",
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-2.5 size-4 text-[var(--text-tertiary)]" />
    </label>
  );
}
