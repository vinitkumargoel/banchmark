import { useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { PersonName } from "../../components/grc/PersonName";
import { Avatar, Card, Drawer } from "../../components/ui";
import { useEntitiesStore } from "../../stores/entities";

export default function PeoplePage() {
  const [params, setParams] = useSearchParams();
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks)));
  const personId = params.get("drawer")?.replace("person:", "") ?? null;
  const person = personId ? people.find((item) => item.id === personId) : undefined;
  return <div className="page"><h1 className="page-title">People</h1><div className="grid gap-3 md:grid-cols-3 xl:grid-cols-5">{people.map((item) => <button key={item.id} type="button" onClick={() => { params.set("drawer", `person:${item.id}`); setParams(params, { replace: true }); }} className="text-left"><Card><Avatar name={item.name} /><h2 className="mt-2 font-semibold">{item.name}</h2><p className="text-sm text-[var(--text-secondary)]">{item.role}</p><p className="text-sm">{item.department}</p><p className="mt-2 text-xs text-[var(--text-secondary)]">{controls.filter((control) => control.ownerId === item.id).length} controls · {tasks.filter((task) => task.assigneeId === item.id && task.state !== "done").length} open tasks</p></Card></button>)}</div><Drawer open={Boolean(person)} title={person?.name ?? "Person"} onClose={() => { params.delete("drawer"); setParams(params); }}>{person ? <div className="grid gap-3"><PersonName id={person.id} /><h3 className="font-semibold">Assignments</h3>{tasks.filter((task) => task.assigneeId === person.id).map((task) => <div key={task.id} className="rounded border border-[var(--border-subtle)] p-2">{task.title}</div>)}</div> : null}</Drawer></div>;
}
