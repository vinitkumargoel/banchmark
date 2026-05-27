import { createPortal } from 'react-dom';
import { type ReactNode } from 'react';

interface PopoverProps {
  open: boolean;
  anchor: { x: number; y: number };
  onClose: () => void;
  children: ReactNode;
}

export function Popover({ open, anchor, onClose, children }: PopoverProps) {
  if (!open) {
    return null;
  }
  return createPortal(
    <>
      <button
        aria-label="Close"
        className="fixed inset-0 z-40 bg-[var(--bg-overlay)]"
        onClick={onClose}
      />
      <section
        style={{ top: anchor.y, left: anchor.x }}
        className="absolute z-50 min-w-60 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-overlay)]"
      >
        {children}
      </section>
    </>,
    document.body,
  );
}
