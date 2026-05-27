import { useGlobalShortcuts } from "../hooks/useGlobalShortcuts";

interface Props {
  children: React.ReactNode;
}

export function GlobalShortcutsProvider({ children }: Props) {
  useGlobalShortcuts();
  return <>{children}</>;
}
