import type { InputHTMLAttributes } from "react";
import { clsx } from "clsx";

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

export function Switch({ label, description, id, className, ...props }: SwitchProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <label
      htmlFor={inputId}
      className={clsx(
        "flex items-start gap-3 cursor-pointer",
        props.disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <div className="relative mt-0.5">
        <input
          type="checkbox"
          role="switch"
          id={inputId}
          className="sr-only"
          {...props}
        />
        <div
          className={clsx(
            "w-9 h-5 rounded-full transition-colors duration-150 relative",
            props.checked ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
          )}
        >
          <div
            className={clsx(
              "absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-150",
              props.checked ? "translate-x-4" : "translate-x-0"
            )}
          />
        </div>
      </div>
      {(label ?? description) && (
        <div className="flex flex-col gap-0.5">
          {label && <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>}
          {description && <span className="text-xs text-[var(--text-tertiary)]">{description}</span>}
        </div>
      )}
    </label>
  );
}
