import { type ReactNode, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { X } from "lucide-react";
import { IconButton } from "./IconButton";
import { useFocusTrap } from "../../hooks/useFocusTrap";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  width?: number;
  className?: string;
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  width = 560,
  className,
}: DrawerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(containerRef, open);

  useEffect(() => {
    if (!open) return;
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            className="fixed inset-0 bg-[var(--bg-overlay)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={clsx(
              "relative z-10 h-full overflow-y-auto",
              "bg-[var(--bg-surface)] border-l border-[var(--border-subtle)]",
              "shadow-[var(--shadow-overlay)]",
              className
            )}
            style={{ width: Math.min(width, window.innerWidth) }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            {title && (
              <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <h2 className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  {title}
                </h2>
                <IconButton
                  icon={<X className="w-4 h-4" />}
                  aria-label="Close drawer"
                  onClick={onClose}
                  size="sm"
                />
              </div>
            )}
            <div className="p-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
