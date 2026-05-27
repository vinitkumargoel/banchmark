interface SwitchProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
}

export function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative inline-flex h-5 w-9 rounded-full border border-[var(--border)] bg-[var(--bg-surface-2)]"
      >
        <span
          className="absolute top-0.5 h-4 w-4 rounded-full bg-[var(--accent)] transition"
          style={{ left: checked ? "18px" : "2px" }}
        />
      </button>
      {label}
    </label>
  );
}
