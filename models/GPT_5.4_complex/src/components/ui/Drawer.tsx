import { ReactNode } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { IconButton } from "@/components/ui/IconButton";
import { Portal } from "@/components/ui/portal";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  width?: number;
}

export function Drawer({ open, onClose, title, children, width = 640 }: DrawerProps) {
  const ref = useFocusTrap(open, onClose);
  if (!open) return null;
  return (
    <Portal>
      <div className="fixed inset-0 z-50 bg-[var(--bg-overlay)]">
        <motion.aside
          ref={ref}
          initial={{ x: width }}
          animate={{ x: 0 }}
          className="shadow-overlay absolute right-0 top-0 h-full overflow-auto border-l border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          style={{ width: `min(${width}px, 96vw)` }}
        >
          <div className="sticky top-0 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="title-section">{title}</div>
            <IconButton label="Close drawer" onClick={onClose}>
              <X className="size-4" />
            </IconButton>
          </div>
          <div className="p-4">{children}</div>
        </motion.aside>
      </div>
    </Portal>
  );
}
