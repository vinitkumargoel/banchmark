import type { ID } from "@/types/domain";

export function toRecord<T extends { id: ID }>(items: T[]) {
  return items.reduce<Record<ID, T>>((accumulator, item) => {
    accumulator[item.id] = item;
    return accumulator;
  }, {});
}
