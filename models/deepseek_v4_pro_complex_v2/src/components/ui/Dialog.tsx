// file: src/components/ui/Dialog.tsx
import { useRef, useEffect, type ReactNode, type FC, useCallback } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { X } from "lucide-react";
import { useFocusTrap } from "../../hooks/useFocusTrap";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};

export const Dialog: FC<DialogProps> = ({
  open,
  onClose,
  title,
  children,
  size = "md",
  className,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, handleKey]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-[var(--bg-overlay)]"
        style={{ animation: "fadeIn 150ms ease" }}
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "dialog-title" : undefined}
        className={clsx(
          "relative z-10 w-full rounded-[var(--radius-modal)] border border-border-subtle bg-bg-surface shadow-overlay",
          "mx-4 max-h-[85vh] overflow-y-auto",
          sizeClasses[size],
          className
        )}
        style={{ animation: "modalIn 180ms ease" }}
      >
        {title && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle">
            <h2
              id="dialog-title"
              className="text-[16px] font-semibold text-text-primary"
            >
              {title}
            </h2>
            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="rounded-[var(--radius-input)] p-1 text-text-tertiary hover:text-text-secondary hover:bg-bg-surface-2"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>,
    document.body
  );
};
