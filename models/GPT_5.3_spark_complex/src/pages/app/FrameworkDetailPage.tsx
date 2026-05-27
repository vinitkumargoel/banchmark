import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { ControlStatusBadge } from '@/components/grc/Tokens';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/Progress';
import { useUiStore } from '@/stores/ui';
import type { Framework, FrameworkKey, Control } from '@/types/domain';

export function FrameworkDetailPage() {
  const { key } = useParams();
  const frameworkKey = (key ?? '') as FrameworkKey;
  const framework = useEntitiesStore((state) => state.frameworks[frameworkKey]) as Framework | undefined;
  const controls = useEntitiesStore(
    useShallow((state) =>
      Object.values(state.controls).filter((control: Control) =>
        control.framework_requirements.some((requirement) => requirement.frameworkId === frameworkKey),
      ),
    ),
  );
  const people = useEntitiesStore((state) => state.people);
  const setOpenDrawer = useUiStore((state) => state.setOpenDrawer);
  const navigate = useNavigate();

  if (!framework) {
    return <div className="text-sm">Framework not found.</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{framework.name}</h1>
        <Button variant="secondary" onClick={() => alert('Export not implemented')}>Export status report</Button>
      </div>
      <div className="grid gap-2 md:grid-cols-6">
        <div className="text-sm">Total: {framework.controlsTotal}</div>
        <div className="text-sm">Implemented: {framework.implemented}</div>
        <div className="text-sm">In progress: {framework.inProgress}</div>
        <div className="text-sm">Needs review: {framework.needsReview}</div>
        <div className="text-sm">Failing: {framework.failing}</div>
        <div className="text-sm">Not started: {framework.notStarted}</div>
      </div>
      <div className="rounded border border-[var(--border)] bg-[var(--bg-surface)] p-3">
        {framework.sections.map((section) => {
          const bySection = controls.filter((control) =>
            control.framework_requirements.some((req) => req.requirementId.includes(section.title)),
          );
          return (
            <details key={section.key} className="border-b border-[var(--border)] py-2">
              <summary className="font-semibold">{section.title}</summary>
              <div className="mt-2 overflow-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-[var(--text-tertiary)]">
                      <th>ID</th>
                      <th>Name</th>
                      <th>Status</th>
                      <th>Owner</th>
                      <th>Evidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bySection.slice(0, 9).map((control) => (
                      <tr
                        key={control.id}
                        onClick={() => {
                          setOpenDrawer(`control:${control.id}`);
                          navigate('/app/controls', { state: { openDrawer: `control:${control.id}` } as never });
                        }}
                        className="cursor-pointer border-t border-[var(--border)]"
                      >
                        <td className="py-1 font-mono">{control.id}</td>
                        <td>{control.name}</td>
                        <td><ControlStatusBadge status={control.status} /></td>
                        <td>
                          <Avatar name={people[control.ownerId]?.name ?? 'Unknown'} size={20} />
                        </td>
                        <td>{control.evidenceCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
