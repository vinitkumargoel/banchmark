import { useEffect, useRef } from 'react';

type SeqSpec = {
  first: string;
  second: string;
  action: () => void;
};

export function useSequenceShortcut(specs: SeqSpec[]) {
  const buffer = useRef<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.length !== 1) {
        return;
      }
      const key = event.key.toLowerCase();
      if (!buffer.current) {
        if (specs.some((entry) => entry.first === key)) {
          buffer.current = key;
          timer.current = window.setTimeout(() => {
            buffer.current = null;
          }, 1500);
          return;
        }
      } else {
        const first = buffer.current;
        const next = specs.find((entry) => entry.first === first && entry.second === key);
        if (next) {
          event.preventDefault();
          next.action();
        }
        buffer.current = null;
        if (timer.current) {
          window.clearTimeout(timer.current);
          timer.current = null;
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (timer.current) {
        window.clearTimeout(timer.current);
      }
    };
  }, [specs]);
}
