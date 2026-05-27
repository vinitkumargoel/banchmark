import { useEffect, useRef } from 'react';

export function useFocusTrap<T extends HTMLElement = HTMLDivElement>(isOpen: boolean) {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const root = containerRef.current;
    if (!root) {
      return;
    }

    const focusables = () =>
      Array.from(
        root.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute('disabled') && el.tabIndex >= 0);

    const nodes = focusables();
    const first = nodes[0] ?? null;
    const last = nodes[nodes.length - 1] ?? null;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') {
        return;
      }
      if (!nodes.length) {
        return;
      }
      const currentIndex = nodes.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey) {
        if (currentIndex <= 0) {
          event.preventDefault();
          last?.focus();
        }
        return;
      }
      if (currentIndex === nodes.length - 1 || currentIndex === -1) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    first?.focus();
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return containerRef;
}
