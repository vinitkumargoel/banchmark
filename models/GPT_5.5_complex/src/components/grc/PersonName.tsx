import { useEntitiesStore } from "../../stores/entities";
import { Avatar } from "../ui";

type Props = { id: string; avatar?: boolean };

export function PersonName({ id, avatar = true }: Props) {
  const person = useEntitiesStore((state) => state.people[id]);
  if (!person) return <span className="text-[var(--text-tertiary)]">Unassigned</span>;
  return <span className="inline-flex items-center gap-2">{avatar ? <Avatar name={person.name} size="sm" /> : null}{person.name}</span>;
}
