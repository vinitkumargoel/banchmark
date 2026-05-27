import { hashString } from "@/lib/seed";
import type { Person } from "@/types";
import { dateForIndex, makeId, peopleSeed } from "./shared";

export function buildPeople(): Record<string, Person> {
  return Object.fromEntries(
    peopleSeed.map((entry, index) => {
      const id = makeId("PER", index);
      const initials = entry.name
        .split(" ")
        .map((part) => part.charAt(0))
        .join("")
        .slice(0, 2)
        .toUpperCase();
      const createdAt = dateForIndex(index);
      return [
        id,
        {
          id,
          createdAt,
          updatedAt: createdAt,
          createdBy: id,
          activity: [],
          name: entry.name,
          role: entry.role,
          department: entry.department,
          email: `${entry.name.toLowerCase().replace(/[^a-z]+/g, ".")}@helixdemo.com`,
          initials,
          colorSeed: String(hashString(entry.name)),
          isCurrentUser: index === 0,
        },
      ];
    }),
  );
}

export const people = buildPeople();
