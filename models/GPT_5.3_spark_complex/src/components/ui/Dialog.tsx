import { type ReactNode, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { cx } from '@/lib/classNames';

interface DialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Dialog({ open, title, onClose, children }: DialogProps) {
  const focusRef = useFocusTrap<HTMLDivElement>(open);
  const lastRef = useRef<HTMLElement | null>(null);
  if (!open) {
    return null;
  }
  lastRef.current ??= document.activeElement as HTMLElement | null;

  const close = () => {
    onClose();
    lastRef.current?.focus();
  };

  return createPortal(
    <>
      <button
        aria-label="Close"
        className="fixed inset-0 z-40 bg-[var(--bg-overlay)]"
        onClick={close}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="fixed inset-0 z-50 grid place-items-center px-4"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            close();
          }
        }}
      >
        <motion.div
          ref={focusRef}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18 }}
          className={cx(
            'w-full max-w-2xl rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-overlay)]',
          )}
          tabIndex={-1}
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">{title}</h3>
            <button className="text-sm" onClick={close} aria-label="Close">
              Close
            </button>
          </div>
          {children}
        </motion.div>
      </motion.div>
    </>,
    document.body,
  );
}
