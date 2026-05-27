// file: src/components/ui/Tooltip.tsx
import {
  useState,
  useRef,
  useEffect,
  type ReactNode,
  type FC,
} from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

interface TooltipProps {
  content: string;
  children: ReactNode;
  delay?: number;
}

export const Tooltip: FC<TooltipProps> = ({
  content,
  children,
  delay = 400,
}) => {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const show = () => {
    timerRef.current = setTimeout(() => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPos({
          x: rect.left + rect.width / 2,
          y: rect.top - 6,
        });
        setVisible(true);
      }
    }, delay);
  };

  const hide = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(false);
  };

  return (
    <>
      <span
        ref={triggerRef}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        className="inline-flex"
      >
        {children}
      </span>
      {visible &&
        createPortal(
          <div
            role="tooltip"
            className={clsx(
              "fixed z-50 px-2 py-1 text-[11px] text-text-primary bg-bg-surface border border-border rounded-[var(--radius-chip)] whitespace-nowrap",
              "shadow-overlay animate-in fade-in"
            )}
            style={{
              left: pos.x,
              top: pos.y,
              transform: "translate(-50%, -100%)",
            }}
          >
            {content}
          </div>,
          document.body
        )}
    </>
  );
};
