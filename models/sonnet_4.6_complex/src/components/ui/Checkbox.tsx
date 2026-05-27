import type { InputHTMLAttributes } from "react";
import { clsx } from "clsx";
import { Check, Minus } from "lucide-react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  indeterminate?: boolean;
}

export function Checkbox({ label, indeterminate, className, id, ...props }: CheckboxProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <label
      htmlFor={inputId}
      className={clsx(
        "inline-flex items-center gap-2 cursor-pointer select-none",
        props.disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span className="relative flex items-center justify-center">
        <input
          type="checkbox"
          id={inputId}
          className="sr-only"
          {...props}
        />
        <span
          className={clsx(
            "w-4 h-4 rounded-[3px] border transition-colors duration-100 flex items-center justify-center",
            props.checked || indeterminate
              ? "bg-[var(--accent)] border-transparent text-[var(--accent-fg)]"
              : "bg-[var(--bg-surface)] border-[var(--border)]",
            className
          )}
        >
          {indeterminate ? (
            <Minus size={10} />
          ) : props.checked ? (
            <Check size={10} />
          ) : null}
        </span>
      </span>
      {label && (
        <span className="text-sm text-[var(--text-primary)]">{label}</span>
      )}
    </label>
  );
}
