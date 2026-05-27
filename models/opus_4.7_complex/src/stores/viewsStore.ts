// file: src/stores/viewsStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { dataset } from "@/data/dataset";
import type { RecentEntity, SavedView } from "@/types/views";

interface ViewsState {
  savedViews: SavedView[];
  recentEntities: RecentEntity[];
  addSavedView: (view: SavedView) => void;
  removeSavedView: (id: string) => void;
  pushRecent: (entity: RecentEntity) => void;
  clearRecent: () => void;
}

const RECENT_CAP = 8;

export const useViewsStore = create<ViewsState>()(
  persist(
    (set) => ({
      savedViews: dataset.savedViews,
      recentEntities: [],
      addSavedView: (view) => set((s) => ({ savedViews: [...s.savedViews, view] })),
      removeSavedView: (id) => set((s) => ({ savedViews: s.savedViews.filter((v) => v.id !== id) })),
      pushRecent: (entity) =>
        set((s) => ({
          recentEntities: [entity, ...s.recentEntities.filter((e) => e.id !== entity.id)].slice(0, RECENT_CAP),
        })),
      clearRecent: () => set({ recentEntities: [] }),
    }),
    {
      name: "helixgrc-views",
      partialize: (s) => ({ savedViews: s.savedViews, recentEntities: s.recentEntities }),
    },
  ),
);

/** Saved views scoped to a list page. */
export const savedViewsForPage = (views: SavedView[], page: string): SavedView[] =>
  views.filter((v) => v.page === page);
