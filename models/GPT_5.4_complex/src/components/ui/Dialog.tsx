import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { Portal } from "@/components/ui/portal";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Dialog({ open, onClose, title, children }: DialogProps) {
  const ref = useFocusTrap(open, onClose);
  if (!open) return null;
  return (
    <Portal>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] p-4"
      >
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="shadow-overlay w-full max-w-xl rounded-[var(--radius-modal)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
        >
          <div className="mb-4 text-lg font-semibold">{title}</div>
          {children}
        </motion.div>
      </motion.div>
    </Portal>
  );
}
