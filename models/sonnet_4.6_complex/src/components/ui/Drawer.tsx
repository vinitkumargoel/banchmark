import type { ReactNode } from "react";
import { useEffect } from "react";
import { clsx } from "clsx";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { IconButton } from "./IconButton";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  width?: string;
  headerActions?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  description,
  children,
  width = "560px",
  headerActions,
}: DrawerProps) {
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
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? "drawer-title" : undefined}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-[var(--bg-overlay)]"
            onClick={onClose}
          />
          <motion.div
            ref={trapRef as React.RefObject<HTMLDivElement>}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ width }}
            className={clsx(
              "relative h-full bg-[var(--bg-surface)] border-l border-[var(--border)]",
              "flex flex-col overflow-hidden"
            )}
          >
            <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4 border-b border-[var(--border-subtle)] shrink-0">
              <div className="flex-1 min-w-0">
                {title && (
                  <h2 id="drawer-title" className="text-base font-semibold text-[var(--text-primary)] truncate">{title}</h2>
                )}
                {description && (
                  <p className="text-sm text-[var(--text-tertiary)] mt-0.5">{description}</p>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {headerActions}
                <IconButton aria-label="Close drawer" onClick={onClose} size="sm">
                  <X size={14} />
                </IconButton>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
