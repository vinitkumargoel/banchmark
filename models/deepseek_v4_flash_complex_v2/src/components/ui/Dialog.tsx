/* file: src/components/ui/Dialog.tsx */

import { type ReactNode, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap.ts';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  width?: string;
}

export function Dialog({ open, onClose, title, children, width = '480px' }: DialogProps) {
  const trapRef = useFocusTrap<HTMLDivElement>(open, onClose);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const prev = document.activeElement as HTMLElement | null;
      return () => {
        document.body.style.overflow = '';
        prev?.focus();
      };
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-[var(--bg-overlay)]"
            onClick={onClose}
          />
          <motion.div
            ref={trapRef as React.Ref<HTMLDivElement>}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative bg-[var(--bg-surface)] border border-[var(--border)] radius-modal shadow-overlay max-h-[85vh] overflow-y-auto"
            style={{ width, maxWidth: '90vw' }}
          >
            {title && (
              <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-subtle)]">
                <h2 className="text-[14px] font-semibold text-[var(--text-primary)]">{title}</h2>
                <button
                  onClick={onClose}
                  className="p-1 rounded-[4px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]"
                  aria-label="Close dialog"
                >
                  <X size={16} />
                </button>
              </div>
            )}
            <div className="p-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}