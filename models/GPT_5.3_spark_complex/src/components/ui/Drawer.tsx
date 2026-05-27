import { type ReactNode, useRef } from 'react';
import { motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '@/hooks/useFocusTrap';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  width?: number;
  children: ReactNode;
}

export function Drawer({ open, onClose, width = 560, children }: DrawerProps) {
  const focusRef = useFocusTrap<HTMLElement>(open);
  const lastFocus = useRef<HTMLElement | null>(null);
  if (!open) {
    return null;
  }
  lastFocus.current = document.activeElement as HTMLElement | null;

  return createPortal(
    <>
      <button
        aria-label="Close"
        className="fixed inset-0 z-40 bg-[var(--bg-overlay)]"
        onClick={() => {
          onClose();
          lastFocus.current?.focus();
        }}
      />
      <motion.aside
        ref={focusRef}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.2 }}
        style={{ width }}
        className="fixed right-0 top-0 z-50 h-full overflow-auto border-l border-[var(--border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-overlay)]"
        role="dialog"
        aria-label="Detail drawer"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            onClose();
            lastFocus.current?.focus();
          }
        }}
      >
        {children}
      </motion.aside>
    </>,
    document.body,
  );
}
