// file: src/components/ui/Switch.tsx
import { forwardRef, type InputHTMLAttributes } from "react";
import clsx from "clsx";

interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, className, id, ...props }, ref) => {
    return (
      <label
        className={clsx(
          "inline-flex items-center gap-2 cursor-pointer select-none text-[13px] text-text-primary",
          className
        )}
      >
        <span className="relative inline-flex items-center">
          <input
            ref={ref}
            type="checkbox"
            role="switch"
            id={id}
            className="peer sr-only"
            {...props}
          />
          <span
            className={clsx(
              "h-5 w-9 rounded-full border-2 transition-colors duration-150",
              "peer-checked:bg-accent peer-checked:border-accent",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] peer-focus-visible:ring-offset-1",
              "bg-bg-surface-2 border-border",
              "after:content-[''] after:absolute after:left-0.5 after:top-0.5 after:h-3 after:w-3 after:rounded-full after:bg-white after:transition-transform",
              "peer-checked:after:translate-x-[16px]",
              "after:shadow-sm"
            )}
          />
        </span>
        {label && <span>{label}</span>}
      </label>
    );
  }
);

Switch.displayName = "Switch";