import { useUiStore } from "../../stores/ui";

export function useToast() {
  return useUiStore((state) => state.addToast);
}
