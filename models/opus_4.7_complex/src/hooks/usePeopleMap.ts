// file: src/hooks/usePeopleMap.ts
import { useMemo } from "react";
import { useEntitiesStore } from "@/stores/entitiesStore";
import type { Person } from "@/types/people";

/** Map of person id → Person for O(1) lookups in table cells. */
export function usePeopleMap(): Map<string, Person> {
  const people = useEntitiesStore((s) => s.people);
  return useMemo(() => new Map(people.map((p) => [p.id, p])), [people]);
}
