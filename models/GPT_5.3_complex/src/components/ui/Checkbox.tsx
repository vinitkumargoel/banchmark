import { Check } from "lucide-react";

interface CheckboxProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
}

export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-[var(--text-primary)]">
      <button
        type="button"
        aria-checked={checked}
        role="checkbox"
        onClick={() => onChange(!checked)}
        className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-surface)]"
      >
        {checked ? <Check className="h-3 w-3" /> : null}
      </button>
      {label}
    </label>
  );
}
