import type { PropsWithChildren } from "react";
import { ToastViewport } from "@/components/ui/Toast";
import { useThemeSync } from "@/hooks/use-theme-sync";

function ThemeController() {
  useThemeSync();
  return null;
}

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <>
      <ThemeController />
      {children}
      <ToastViewport />
    </>
  );
}
