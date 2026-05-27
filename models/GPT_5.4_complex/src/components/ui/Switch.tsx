import { cn } from "@/lib/cn";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <label className="inline-flex items-center gap-3 text-sm">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "focus-ring inline-flex h-6 w-10 items-center rounded-full border border-[var(--border)] p-0.5 transition-colors",
          checked ? "bg-[var(--accent)]" : "bg-[var(--bg-surface-2)]",
        )}
      >
        <span
          className={cn(
            "size-4 rounded-full bg-[var(--bg-surface)] transition-transform",
            checked ? "translate-x-4" : "translate-x-0",
          )}
        />
      </button>
      {label}
    </label>
  );
}
