import type { Framework, FrameworkSection, FrameworkKey } from "@/types";
import { dateForIndex, frameworkMeta, makeId } from "./shared";

export function buildFrameworks(sectionControlIds: Record<FrameworkKey, Record<string, string[]>>): Record<FrameworkKey, Framework> {
  return Object.fromEntries(
    (Object.keys(frameworkMeta) as FrameworkKey[]).map((key, index) => {
      const meta = frameworkMeta[key];
      const sections: FrameworkSection[] = meta.sectionTitles.map((title, sectionIndex) => ({
        id: `${key}-section-${String(sectionIndex + 1).padStart(2, "0")}`,
        title,
        controlIds: sectionControlIds[key][`${key}-section-${String(sectionIndex + 1).padStart(2, "0")}`] ?? [],
      }));
      const createdAt = dateForIndex(index);
      return [
        key,
        {
          id: key,
          createdAt,
          updatedAt: createdAt,
          createdBy: makeId("PER", meta.ownerIndex),
          activity: [],
          key,
          name: meta.name,
          version: meta.version,
          ownerId: makeId("PER", meta.ownerIndex),
          totalControls: sections.reduce((sum, section) => sum + section.controlIds.length, 0),
          lastAssessmentAt: dateForIndex(50 + index * 5),
          nextAuditAt: dateForIndex(180 + index * 12),
          sections,
        },
      ];
    }),
  ) as unknown as Record<FrameworkKey, Framework>;
}
