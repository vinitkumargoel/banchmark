import { type ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export function Switch({ checked, onChange, label, className, ...props }: SwitchProps) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      <button
        role="switch"
        aria-checked={checked}
        type="button"
        className={clsx(
          "relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors duration-150",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
          checked ? "bg-[var(--accent)]" : "bg-[var(--border)]",
          className
        )}
        onClick={() => onChange(!checked)}
        {...props}
      >
        <span
          className={clsx(
            "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-150",
            checked ? "translate-x-4 mt-[2px] ml-[2px]" : "translate-x-0 mt-[2px] ml-[2px]"
          )}
        />
      </button>
      {label && (
        <span className="text-sm text-[var(--text-primary)]">{label}</span>
      )}
    </label>
  );
}
