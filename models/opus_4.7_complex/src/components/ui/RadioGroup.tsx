// file: src/components/ui/RadioGroup.tsx
import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface RadioOption<T extends string> {
  value: T;
  label: ReactNode;
  description?: string;
}

interface RadioGroupProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: Array<RadioOption<T>>;
  label: string;
  className?: string;
}

export function RadioGroup<T extends string>({ value, onChange, options, label, className }: RadioGroupProps<T>) {
  const move = (dir: 1 | -1) => {
    const idx = options.findIndex((o) => o.value === value);
    const next = options[(idx + dir + options.length) % options.length];
    if (next) onChange(next.value);
  };

  return (
    <div role="radiogroup" aria-label={label} className={cn("space-y-1.5", className)}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                e.preventDefault();
                move(1);
              } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                e.preventDefault();
                move(-1);
              }
            }}
            className={cn(
              "flex w-full items-start gap-2.5 rounded-control border p-2.5 text-left transition-colors",
              selected ? "border-accent bg-surface-2" : "border-default hover:bg-surface-2",
            )}
          >
            <span
              className={cn(
                "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border",
                selected ? "border-accent" : "border-strong",
              )}
              aria-hidden
            >
              {selected && <span className="size-2 rounded-full bg-accent" />}
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-medium text-primary">{opt.label}</span>
              {opt.description && <span className="block text-[12px] text-secondary">{opt.description}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
