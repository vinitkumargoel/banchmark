import { type SelectHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, placeholder, error, className, id, ...props }, ref) => {
    const selectId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label
            htmlFor={selectId}
            className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-[0.06em]"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={clsx(
              "h-8 w-full pl-3 pr-8 text-sm appearance-none rounded-[var(--radius-input)]",
              "bg-[var(--bg-surface)] text-[var(--text-primary)]",
              "border border-[var(--border)]",
              "focus:outline-2 focus:outline-offset-0 focus:outline-[var(--focus-ring)]",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              error && "border-[var(--danger-fg)]",
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)] pointer-events-none" />
        </div>
        {error && (
          <p className="text-xs text-[var(--danger-fg)]">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
