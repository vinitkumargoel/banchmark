import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type Props = { trigger: (open: boolean) => ReactNode; children: (close: () => void) => ReactNode; align?: "left" | "right" };

export function Popover({ trigger, children, align = "right" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);
  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen((value) => !value)}>{trigger(open)}</div>
      {open ? (
        <div className={`absolute z-40 mt-2 w-80 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] p-2 shadow-[0_1px_2px_rgb(0_0_0_/_0.04)] ${align === "right" ? "right-0" : "left-0"}`}>
          {children(() => setOpen(false))}
        </div>
      ) : null}
    </div>
  );
}
