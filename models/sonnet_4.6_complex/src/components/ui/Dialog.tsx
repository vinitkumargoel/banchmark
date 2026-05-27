import type { ReactNode } from "react";
import { useEffect } from "react";
import { clsx } from "clsx";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { IconButton } from "./IconButton";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  size = "md",
  className,
}: DialogProps) {
  const trapRef = useFocusTrap(open);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? "dialog-title" : undefined}
          aria-describedby={description ? "dialog-desc" : undefined}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[var(--bg-overlay)]"
            onClick={onClose}
          />
          <motion.div
            ref={trapRef as React.RefObject<HTMLDivElement>}
            initial={{ opacity: 0, scale: 0.97, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.15 }}
            className={clsx(
              "relative w-full bg-[var(--bg-surface)] border border-[var(--border)]",
              "rounded-[8px] flex flex-col max-h-[90vh] overflow-hidden",
              sizeStyles[size],
              className
            )}
          >
            {title && (
              <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4">
                <div>
                  <h2 id="dialog-title" className="text-base font-semibold text-[var(--text-primary)]">{title}</h2>
                  {description && (
                    <p id="dialog-desc" className="text-sm text-[var(--text-tertiary)] mt-1">{description}</p>
                  )}
                </div>
                <IconButton aria-label="Close dialog" onClick={onClose} size="sm">
                  <X size={14} />
                </IconButton>
              </div>
            )}
            <div className="flex-1 overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
