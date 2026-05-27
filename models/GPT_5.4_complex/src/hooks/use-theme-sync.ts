import { useEffect } from "react";
import { useUiStore } from "@/stores/ui-store";

export function useThemeSync() {
  const theme = useUiStore((state) => state.theme);
  const setResolvedTheme = useUiStore((state) => state.setResolvedTheme);
  const density = useUiStore((state) => state.density);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.dataset.theme = resolved;
      setResolvedTheme(resolved);
    };
    applyTheme();
    media.addEventListener("change", applyTheme);
    return () => media.removeEventListener("change", applyTheme);
  }, [setResolvedTheme, theme]);

  useEffect(() => {
    document.documentElement.dataset.density = density;
  }, [density]);
}
