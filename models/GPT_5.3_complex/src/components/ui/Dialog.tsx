import { AnimatePresence, motion } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";
import { useFocusTrap, useReducedMotion } from "../../hooks";

interface DialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Dialog({ open, title, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useFocusTrap(open, ref, onClose);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.15 }}
        >
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] p-4"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold">{title}</h2>
              <button type="button" aria-label="Close dialog" onClick={onClose}>
                ×
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
