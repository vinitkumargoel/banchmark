import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { IconButton } from "./IconButton";

type Props = { open: boolean; title: string; onClose: () => void; children: ReactNode; width?: string };

export function Drawer({ open, title, onClose, children, width = "w-[min(680px,100vw)]" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-40 bg-[var(--bg-overlay)]">
      <motion.aside
        ref={ref}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 0.2 }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`ml-auto h-full ${width} overflow-auto border-l border-[var(--border)] bg-[var(--bg-surface)]`}
      >
        <div className="sticky top-0 z-10 flex h-12 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4">
          <h2 className="font-semibold">{title}</h2>
          <IconButton label="Close drawer" onClick={onClose}><X size={16} /></IconButton>
        </div>
        <div className="p-4">{children}</div>
      </motion.aside>
    </div>,
    document.body
  );
}
