import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "focus-ring inline-flex size-4 items-center justify-center rounded-[4px] border border-[var(--border)]",
          checked && "bg-[var(--accent)] text-[var(--accent-fg)]",
        )}
      >
        {checked ? <Check className="size-3" /> : null}
      </button>
      {label}
    </label>
  );
}
