import { useMemo } from 'react';
import { Card } from '@/components/ui/Card';
import { SmallSparkline } from '@/components/charts/SmallSparkline';
import { RiskStatusBadge } from '@/components/grc/Tokens';
import { useShallow } from 'zustand/shallow';
import { useEntitiesStore } from '@/stores/entities';
import { useUrlState } from '@/hooks/useUrlState';

const periods = ['Last 7 days', 'Last 30 days', 'Last quarter', 'YTD', 'Custom'];

export function OverviewPage() {
  const { state, setState } = useUrlState({ period: 'Last 7 days' });
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const tasks = useEntitiesStore(useShallow((state) => Object.values(state.tasks)));
  const activity = useEntitiesStore(useShallow((state) => state.activity));

  const controlValues = controls;
  const myTasks = useMemo(() => tasks.filter((task) => task.ownerId === 'person-01').slice(0, 8), [tasks]);
  const kpis = [
    { label: 'Open findings', value: 12, delta: '+3' },
    { label: 'Controls failing', value: controlValues.filter((control) => control.status === 'failing').length, delta: '+1' },
    { label: 'Evidence expiring 30d', value: 11, delta: '-2' },
    { label: 'Open risks', value: 14, delta: '+5' },
    { label: 'Vendors due', value: 3, delta: '0' },
    { label: 'SLA breaches', value: 2, delta: '-1' },
    { label: 'Active incidents', value: 1, delta: '0' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold">Overview</h1>
        <select
          value={state.period}
          onChange={(event) => setState({ period: event.target.value })}
          className="h-8 rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-sm"
        >
          {periods.map((entry) => (
            <option key={entry}>{entry}</option>
          ))}
        </select>
        <button className="ml-auto rounded border border-[var(--border)] px-2 py-1 text-sm">Refresh</button>
      </div>

      <div className="grid gap-2 md:grid-cols-4">
        {kpis.slice(0, 4).map((kpi) => (
          <Card key={kpi.label}>
            <div className="text-xs text-[var(--text-tertiary)]">{kpi.label}</div>
            <div className="text-2xl">{kpi.value}</div>
            <SmallSparkline data={[1, 2, 2, 3, 4, 2, 6]} />
            <div className="text-xs text-[var(--text-secondary)]">{kpi.delta}</div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="grid gap-2 md:grid-cols-2">
          <div>
            <h3 className="font-semibold">My tasks</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {myTasks.slice(0, 8).map((task) => (
                <li key={task.id} className="flex items-center justify-between border-b border-[var(--border-subtle)] py-1">
                  <span>{task.title}</span>
                  <RiskStatusBadge status="identified" />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Recent activity</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {activity.slice(0, 5).map((event) => (
                <li key={event.id} className="border-b border-[var(--border-subtle)] py-1">
                  <span className="font-mono text-xs">{event.entityType}</span> {event.message}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="mb-2 font-semibold">Framework control health</h3>
        <div className="grid gap-2 md:grid-cols-3">
          <div>
            <small className="text-xs">SOC 2</small>
            <div className="mt-2 h-2 rounded bg-[var(--bg-surface-2)]">
              <div style={{ width: '60%' }} className="h-2 rounded bg-[var(--success-fg)]" />
            </div>
          </div>
          <div>
            <small className="text-xs">ISO 27001</small>
            <div className="mt-2 h-2 rounded bg-[var(--bg-surface-2)]">
              <div style={{ width: '40%' }} className="h-2 rounded bg-[var(--warning-fg)]" />
            </div>
          </div>
          <div>
            <small className="text-xs">HIPAA</small>
            <div className="mt-2 h-2 rounded bg-[var(--bg-surface-2)]">
              <div style={{ width: '52%' }} className="h-2 rounded bg-[var(--info-fg)]" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
