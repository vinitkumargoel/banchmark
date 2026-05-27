import { useEffect } from "react";
import { useUiStore } from "../stores";

export function useThemeSync(): void {
  const theme = useUiStore((state) => state.theme);
  const density = useUiStore((state) => state.density);
  const setResolvedTheme = useUiStore((state) => state.setResolvedTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.density = density;
  }, [density]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.dataset.theme = resolved;
      setResolvedTheme(resolved);
    };
    applyTheme();
    const listener = () => applyTheme();
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [setResolvedTheme, theme]);
}
