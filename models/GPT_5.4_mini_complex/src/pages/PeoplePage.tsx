import { useState } from "react";
import { Card, Drawer } from "@/components/ui";
import { Avatar } from "@/components/ui";
import { useShallow } from "zustand/react/shallow";
import { PageFrame } from "./_shared/PageFrame";
import { useEntitiesStore } from "@/stores/useEntitiesStore";

export function PeoplePage(): JSX.Element {
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const [personId, setPersonId] = useState<string>("");
  const person = people.find((item) => item.id === personId);
  return <PageFrame title="People"><div className="grid gap-4 md:grid-cols-3 xl:grid-cols-5">{people.map((person) => <button key={person.id} onClick={() => setPersonId(person.id)}><Card className="space-y-3 p-[var(--card-pad)]"><Avatar name={person.name} /><div><div className="font-medium">{person.name}</div><div className="text-sm text-[var(--text-secondary)]">{person.role}</div></div></Card></button>)}</div><Drawer open={Boolean(person)} onOpenChange={(open) => { if (!open) setPersonId(""); }} title={person?.name ?? "Person"}>{person ? <div className="space-y-3 p-4"><div className="text-sm text-[var(--text-secondary)]">{person.department}</div></div> : null}</Drawer></PageFrame>;
}
