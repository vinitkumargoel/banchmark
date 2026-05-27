import type { SelectHTMLAttributes } from "react";
import { clsx } from "clsx";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label?: string;
  error?: string | undefined;
  hint?: string | undefined;
  options: SelectOption[];
  placeholder?: string;
  fullWidth?: boolean;
}

export function Select({
  label,
  error,
  hint,
  options,
  placeholder,
  fullWidth = false,
  className,
  id,
  ...props
}: SelectProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={clsx("flex flex-col gap-1.5", fullWidth && "w-full")}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-[var(--text-secondary)]"
        >
          {label}
          {props.required && <span className="text-[var(--danger-fg)] ml-0.5">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        <select
          id={inputId}
          className={clsx(
            "h-8 w-full appearance-none bg-[var(--bg-surface)] border rounded-[6px]",
            "pl-3 pr-8 text-sm text-[var(--text-primary)]",
            "transition-colors duration-100 cursor-pointer",
            "focus:outline-2 focus:outline-[var(--focus-ring)] focus:outline-offset-0 focus:border-transparent",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error
              ? "border-[var(--danger-fg)]"
              : "border-[var(--border)] hover:border-[var(--border-strong)]",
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
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="absolute right-2.5 text-[var(--text-tertiary)] pointer-events-none"
        />
      </div>
      {error && <p className="text-xs text-[var(--danger-fg)]">{error}</p>}
      {hint && !error && <p className="text-xs text-[var(--text-tertiary)]">{hint}</p>}
    </div>
  );
}
