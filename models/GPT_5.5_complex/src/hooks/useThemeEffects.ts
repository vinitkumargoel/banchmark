import { useEffect } from "react";
import { useUiStore } from "../stores/ui";

export function useThemeEffects(): void {
  const theme = useUiStore((state) => state.theme);
  const density = useUiStore((state) => state.density);
  const setResolvedTheme = useUiStore((state) => state.setResolvedTheme);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.dataset.theme = resolved;
      setResolvedTheme(resolved);
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [setResolvedTheme, theme]);

  useEffect(() => {
    document.documentElement.dataset.density = density;
  }, [density]);
}
