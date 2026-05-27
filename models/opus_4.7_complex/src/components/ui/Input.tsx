// file: src/components/ui/Input.tsx
import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
  invalid?: boolean;
}

const base =
  "h-8 w-full rounded-control border bg-surface text-[13px] text-primary placeholder:text-tertiary transition-colors";

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { leftIcon, invalid = false, className, ...rest },
  ref,
) {
  const borders = invalid ? "border-danger" : "border-default focus:border-strong";
  if (leftIcon) {
    return (
      <div className={cn("relative flex items-center", className)}>
        <span className="pointer-events-none absolute left-2.5 grid place-items-center text-tertiary" aria-hidden>
          {leftIcon}
        </span>
        <input ref={ref} className={cn(base, borders, "pl-8 pr-2.5")} aria-invalid={invalid || undefined} {...rest} />
      </div>
    );
  }
  return (
    <input
      ref={ref}
      className={cn(base, borders, "px-2.5", className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
});
