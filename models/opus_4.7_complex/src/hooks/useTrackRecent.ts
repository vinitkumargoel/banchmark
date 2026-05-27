// file: src/hooks/useTrackRecent.ts
import { useEffect } from "react";
import { useViewsStore } from "@/stores/viewsStore";
import type { EntityType } from "@/types/core";

/** Record an entity visit into the command-palette "Recent" list. */
export function useTrackRecent(entity: { type: EntityType; id: string; label: string; title: string } | null | undefined): void {
  const push = useViewsStore((s) => s.pushRecent);
  const id = entity?.id;
  useEffect(() => {
    if (entity) push({ type: entity.type, id: entity.id, label: entity.label, title: entity.title, at: new Date().toISOString() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
}
