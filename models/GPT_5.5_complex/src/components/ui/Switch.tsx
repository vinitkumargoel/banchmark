import clsx from "clsx";

type Props = { checked: boolean; onChange: (checked: boolean) => void; label: string };

export function Switch({ checked, onChange, label }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={clsx("relative h-5 w-9 rounded-md border transition-colors", checked ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--border)] bg-[var(--bg-surface-2)]")}
    >
      <span className={clsx("absolute top-0.5 h-4 w-4 rounded bg-[var(--bg-surface)] transition-transform", checked ? "translate-x-4" : "translate-x-0.5")} />
    </button>
  );
}
