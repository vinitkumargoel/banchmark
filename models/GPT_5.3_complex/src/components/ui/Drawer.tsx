import { AnimatePresence, motion } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";
import { useFocusTrap, useReducedMotion } from "../../hooks";

interface DrawerProps {
  open: boolean;
  title: string;
  widthClassName?: string;
  onClose: () => void;
  children: ReactNode;
}

export function Drawer({ open, title, widthClassName = "w-[560px]", onClose, children }: DrawerProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(open, ref, onClose);
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 bg-[var(--bg-overlay)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.15 }}
        >
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            className={`absolute right-0 top-0 h-full ${widthClassName} border-l border-[var(--border)] bg-[var(--bg-surface)] p-4`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold">{title}</h2>
              <button type="button" aria-label="Close drawer" onClick={onClose}>
                ×
              </button>
            </div>
            <div className="h-[calc(100%-2rem)] overflow-auto pr-1">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
