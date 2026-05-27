// file: src/components/ui/Checkbox.tsx
import { useEffect, useRef, type ReactNode } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/cn";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  indeterminate?: boolean;
  disabled?: boolean;
  label?: ReactNode;
  id?: string;
  className?: string;
  "aria-label"?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export function Checkbox({
  checked,
  onChange,
  indeterminate = false,
  disabled = false,
  label,
  id,
  className,
  "aria-label": ariaLabel,
  onClick,
}: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2 text-[13px] text-primary", disabled && "cursor-not-allowed opacity-50", className)}>
      <span className="relative inline-grid size-4 place-items-center">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          aria-label={ariaLabel}
          onChange={(e) => onChange(e.target.checked)}
          onClick={onClick}
          className="peer size-4 cursor-pointer appearance-none rounded-[4px] border border-strong bg-surface transition-colors checked:border-accent checked:bg-accent indeterminate:border-accent indeterminate:bg-accent disabled:cursor-not-allowed"
        />
        {indeterminate ? (
          <Minus className="pointer-events-none absolute size-3 text-accent-fg" aria-hidden />
        ) : (
          checked && <Check className="pointer-events-none absolute size-3 text-accent-fg" aria-hidden />
        )}
      </span>
      {label}
    </label>
  );
}
