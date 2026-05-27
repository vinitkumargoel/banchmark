// file: src/components/ui/IconButton.tsx
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type IconButtonSize = "sm" | "md";

const SIZE: Record<IconButtonSize, string> = {
  sm: "size-7",
  md: "size-8",
};

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required — icon-only controls must be labelled for screen readers. */
  "aria-label": string;
  icon: ReactNode;
  size?: IconButtonSize;
  active?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, size = "md", active = false, className, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-grid place-items-center rounded-control border border-transparent text-secondary transition-colors",
        "hover:bg-surface-2 hover:text-primary disabled:pointer-events-none disabled:opacity-50",
        active && "bg-surface-2 text-primary",
        SIZE[size],
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  );
});
