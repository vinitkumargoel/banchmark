import type { KeyboardEvent } from "react";
import { useId } from "react";
import { clsx } from "clsx";

interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  name?: string;
  label?: string;
  orientation?: "vertical" | "horizontal";
  className?: string;
}

export function RadioGroup({
  options,
  value,
  onChange,
  name,
  label,
  orientation = "vertical",
  className,
}: RadioGroupProps) {
  const groupId = useId();
  const groupName = name ?? groupId;

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const enabled = options.filter((o) => !o.disabled);
    const idx = enabled.findIndex((o) => o.value === value);
    const isVertical = orientation === "vertical";
    const nextKey = isVertical ? "ArrowDown" : "ArrowRight";
    const prevKey = isVertical ? "ArrowUp" : "ArrowLeft";

    if (e.key === nextKey) {
      e.preventDefault();
      const next = enabled[(idx + 1) % enabled.length];
      if (next) onChange(next.value);
    } else if (e.key === prevKey) {
      e.preventDefault();
      const prev = enabled[(idx - 1 + enabled.length) % enabled.length];
      if (prev) onChange(prev.value);
    }
  }

  return (
    <div className={className}>
      {label && (
        <p className="text-xs font-medium text-[var(--text-secondary)] mb-2">{label}</p>
      )}
      <div
        role="radiogroup"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className={clsx(
          "flex",
          orientation === "vertical" ? "flex-col gap-2" : "flex-row flex-wrap gap-3"
        )}
      >
        {options.map((opt) => (
          <label
            key={opt.value}
            className={clsx(
              "flex items-start gap-2.5 cursor-pointer",
              opt.disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <input
              type="radio"
              name={groupName}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              disabled={opt.disabled}
              className="sr-only"
            />
            <span
              className={clsx(
                "mt-0.5 w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors",
                value === opt.value
                  ? "border-[var(--accent)] bg-[var(--accent)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
              )}
            >
              {value === opt.value && (
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-fg)]" />
              )}
            </span>
            <div>
              <span className="text-sm text-[var(--text-primary)] font-medium">{opt.label}</span>
              {opt.description && (
                <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{opt.description}</p>
              )}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
