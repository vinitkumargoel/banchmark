import { useMemo, useState } from 'react';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { useUrlState } from '@/hooks/useUrlState';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Drawer } from '@/components/ui/Drawer';

function completionTone(rate: number) {
  if (rate >= 90) {
    return 'success';
  }
  if (rate >= 70) {
    return 'info';
  }
  if (rate >= 50) {
    return 'warning';
  }
  return 'danger';
}

function TrainingsDrawer({
  open,
  trainingId,
  onClose,
}: {
  open: boolean;
  trainingId: string | null;
  onClose: () => void;
}) {
  const trainings = useEntitiesStore((state) => state.trainings);
  const people = useEntitiesStore((state) => state.people);

  if (!trainingId) {
    return null;
  }

  const training = trainings[trainingId];
  if (!training) {
    return null;
  }

  const assigneeMap = training.assignees
    .map((assignee) => {
      const person = people[assignee.personId];
      return {
        personName: person?.name ?? assignee.personId,
        completed: assignee.completed,
        completedAt: assignee.completedAt,
      };
    })
    .sort((a, b) => Number(b.completed) - Number(a.completed));

  return (
    <Drawer open={open} onClose={onClose}>
      <div className="space-y-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded border border-[var(--border)] px-3 py-1 text-xs"
        >
          Close
        </button>
        <h2 className="text-xl font-semibold">{training.name}</h2>
        <p className="text-sm text-[var(--text-tertiary)]">Due {new Date(training.dueDate).toLocaleDateString()}</p>
        <p className="text-sm">Completion rate {training.completionRate}%</p>

        <div>
          <h3 className="mb-2 text-sm font-semibold">Participants</h3>
          <div className="space-y-2">
            {assigneeMap.map((assignee) => (
              <Card key={assignee.personName} className="p-2 text-sm">
                <p>{assignee.personName}</p>
                <p className="text-[var(--text-tertiary)]">
                  {assignee.completed
                    ? assignee.completedAt
                      ? `Completed ${new Date(assignee.completedAt).toLocaleDateString()}`
                      : 'Completed'
                    : 'Pending'}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Drawer>
  );
}

export function TrainingsPage() {
  const allTrainings = useEntitiesStore(useShallow((state) => Object.values(state.trainings)));
  const { state: urlState, setState: setUrlState } = useUrlState({
    q: '',
    view: 'table',
  });
  const [openTrainingId, setOpenTrainingId] = useState<string | null>(null);

  const query = urlState.q;

  const view = urlState.view === 'drawer' ? 'drawer' : 'table';
  const trainings = useMemo(
    () =>
      allTrainings.filter((training) => {
      if (query) {
        return training.name.toLowerCase().includes(query.toLowerCase());
      }
        return true;
      }),
    [allTrainings, query],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Trainings</h1>
        <div className="flex items-center gap-2">
          <input
            className="rounded border border-[var(--border)] p-2"
            value={query}
            onChange={(event) => {
              setUrlState({ q: event.target.value });
            }}
            placeholder="Search trainings"
          />
          <select
            value={view}
            onChange={(event) => {
              const next = event.target.value as 'table' | 'drawer';
              setUrlState({ view: next });
            }}
            className="rounded border border-[var(--border)] p-2"
            aria-label="Training view"
          >
            <option value="table">Table</option>
            <option value="drawer">Drawer</option>
          </select>
        </div>
      </div>

      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr className="border-b border-[var(--border)] text-left text-xs uppercase tracking-wide text-[var(--text-tertiary)]">
            <th className="py-2 pr-3">Training</th>
            <th className="py-2 pr-3">Due date</th>
            <th className="py-2 pr-3">Completion</th>
            <th className="py-2">Assignees</th>
          </tr>
        </thead>
        <tbody>
          {trainings.map((training) => (
            <tr
              key={training.id}
              className="cursor-pointer border-b border-[var(--border)] hover:bg-[var(--surface)]"
              onClick={() => setOpenTrainingId(training.id)}
            >
              <td className="py-2 pr-3">{training.name}</td>
              <td className="py-2 pr-3">{new Date(training.dueDate).toLocaleDateString()}</td>
              <td className="py-2 pr-3">
                <Badge tone={completionTone(training.completionRate)}>{training.completionRate}%</Badge>
              </td>
              <td className="py-2">{training.assignees.length}</td>
            </tr>
          ))}
          {trainings.length === 0 ? (
            <tr>
              <td className="py-8 text-center text-sm text-[var(--text-tertiary)]" colSpan={4}>
                No trainings found.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>

      <TrainingsDrawer
        open={view === 'drawer' && Boolean(openTrainingId)}
        trainingId={openTrainingId}
        onClose={() => setOpenTrainingId(null)}
      />
    </div>
  );
}
