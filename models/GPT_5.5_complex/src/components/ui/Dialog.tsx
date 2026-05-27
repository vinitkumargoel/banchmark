import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { IconButton } from "./IconButton";

type Props = { open: boolean; title: string; onClose: () => void; children: ReactNode; width?: string };

export function Dialog({ open, title, onClose, children, width = "max-w-xl" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 grid place-items-center bg-[var(--bg-overlay)] p-4">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.18 }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`w-full ${width} rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-[0_1px_2px_rgb(0_0_0_/_0.04)]`}
      >
        <div className="flex h-12 items-center justify-between border-b border-[var(--border-subtle)] px-4">
          <h2 className="font-semibold">{title}</h2>
          <IconButton label="Close dialog" onClick={onClose}><X size={16} /></IconButton>
        </div>
        <div className="p-4">{children}</div>
      </motion.div>
    </div>,
    document.body
  );
}
