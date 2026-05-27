import { useMemo, useState } from 'react';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { Avatar } from '@/components/ui/Avatar';
import { Drawer } from '@/components/ui/Drawer';
import { useUiStore } from '@/stores/ui';

export function PeoplePage() {
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks)));
  const [selected, setSelected] = useState('');

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">People</h1>
      <div className="grid gap-2 md:grid-cols-3">
        {people.map((person) => {
          const assignedControls = controls.filter((control) => control.ownerId === person.id).length;
          const openTasks = tasks.filter((task) => task.ownerId === person.id && task.state !== 'done').length;
          return (
            <button
              key={person.id}
              onClick={() => setSelected(person.id)}
              className="rounded border border-[var(--border)] p-3 text-left"
            >
              <Avatar name={person.name} />
              <div className="font-semibold">{person.name}</div>
              <div className="text-xs text-[var(--text-secondary)]">{person.department}</div>
              <div className="text-xs">{assignedControls} controls · {openTasks} tasks</div>
            </button>
          );
        })}
      </div>
      {selected ? <PersonDrawer personId={selected} onClose={() => setSelected('')} /> : null}
    </div>
  );
}

function PersonDrawer({ personId, onClose }: { personId: string; onClose: () => void }) {
  const person = useEntitiesStore((state) => state.people[personId]);
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls).filter((control) => control.ownerId === personId)));
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks).filter((task) => task.ownerId === personId)));

  if (!person) {
    return null;
  }

  return (
    <Drawer open onClose={onClose} width={480}>
      <h2 className="text-lg font-semibold">{person.name}</h2>
      <p className="text-sm text-[var(--text-secondary)]">{person.role}</p>
      <div className="mt-2 text-sm">Controls assigned: {controls.length}</div>
      <div className="mt-2 text-sm">Open tasks: {tasks.filter((task) => task.state !== 'done').length}</div>
    </Drawer>
  );
}
