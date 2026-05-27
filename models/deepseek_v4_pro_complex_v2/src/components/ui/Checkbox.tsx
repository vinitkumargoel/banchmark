// file: src/components/ui/Checkbox.tsx
import { forwardRef, type InputHTMLAttributes } from "react";
import clsx from "clsx";
import { Check } from "lucide-react";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  indeterminate?: boolean;
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ indeterminate, label, className, id, ...props }, ref) => {
    return (
      <label
        className={clsx(
          "inline-flex items-center gap-2 cursor-pointer select-none text-[13px] text-text-primary",
          className
        )}
      >
        <span className="relative flex h-4 w-4 items-center justify-center">
          <input
            ref={ref}
            type="checkbox"
            id={id}
            className="peer sr-only"
            {...props}
          />
          <span
            className={clsx(
              "flex h-4 w-4 items-center justify-center rounded-[3px] border transition-colors",
              "peer-checked:bg-accent peer-checked:border-accent",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] peer-focus-visible:ring-offset-1",
              indeterminate && "bg-accent border-accent",
              "border-border hover:border-border-strong"
            )}
          >
            {(props.checked || indeterminate) && (
              <Check className="h-3 w-3 text-accent-fg" strokeWidth={3} />
            )}
          </span>
        </span>
        {label && <span>{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";