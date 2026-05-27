// file: src/components/ui/Portal.tsx
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Render children into document.body (overlays, popovers, toasts). */
export function Portal({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);
  if (!mounted) return null;
  return createPortal(children, document.body);
}
