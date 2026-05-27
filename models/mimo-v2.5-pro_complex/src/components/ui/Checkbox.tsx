import { type InputHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";
import { Check } from "lucide-react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, id, ...props }, ref) => {
    const checkboxId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <label
        htmlFor={checkboxId}
        className="inline-flex items-center gap-2 cursor-pointer select-none"
      >
        <span className="relative flex items-center justify-center w-4 h-4">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className={clsx(
              "peer w-4 h-4 rounded-[3px] appearance-none",
              "border border-[var(--border)] bg-[var(--bg-surface)]",
              "checked:bg-[var(--accent)] checked:border-[var(--accent)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              className
            )}
            {...props}
          />
          <Check className="absolute w-3 h-3 text-[var(--accent-fg)] opacity-0 peer-checked:opacity-100 pointer-events-none" />
        </span>
        {label && (
          <span className="text-sm text-[var(--text-primary)]">{label}</span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
