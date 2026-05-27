import { useEntitiesStore } from '../stores/useEntitiesStore';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { formatDistanceToNow } from 'date-fns';

export default function Overview() {
  const controls = useEntitiesStore((s) => s.controls);
  const risks = useEntitiesStore((s) => s.risks);
  const evidence = useEntitiesStore((s) => s.evidence);
  const incidents = useEntitiesStore((s) => s.incidents);
  const tasks = useEntitiesStore((s) => s.tasks);
  const people = useEntitiesStore((s) => s.people);
  const activity = useEntitiesStore((s) => s.activity);

  const currentUser = people.find((p) => p.isCurrentUser);
  const failingControls = controls.filter((c) => c.status === 'failing').length;
  const expiringEvidence = evidence.filter((e) => e.status === 'expiring_soon').length;
  const highRisks = risks.filter((r) => r.inherentScore >= 12 && r.status !== 'closed').length;
  const activeIncidents = incidents.filter((i) => i.state === 'open' || i.state === 'investigating').length;
  const myTasks = currentUser ? tasks.filter((t) => t.assigneeId === currentUser.id && t.state !== 'done') : [];

  const kpis = [
    { label: 'Failing Controls', value: failingControls, color: 'text-[var(--danger-fg)]' },
    { label: 'Expiring Evidence', value: expiringEvidence, color: 'text-[var(--warning-fg)]' },
    { label: 'High Risks', value: highRisks, color: 'text-[var(--warning-fg)]' },
    { label: 'Active Incidents', value: activeIncidents, color: 'text-[var(--danger-fg)]' },
    { label: 'Total Controls', value: controls.length, color: 'text-[var(--text-primary)]' },
    { label: 'My Tasks', value: myTasks.length, color: 'text-[var(--info-fg)]' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold text-[var(--text-primary)]">Overview</h1>
      <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">
        Welcome back, {currentUser?.name?.split(' ')[0]}
      </p>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
        {kpis.map((kpi) => (
          <Card key={kpi.label} padding="md">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
              {kpi.label}
            </div>
            <div className={`text-2xl font-semibold tabular-nums ${kpi.color}`}>
              {kpi.value}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* My Tasks */}
        <Card padding="md">
          <h2 className="text-[14px] font-semibold text-[var(--text-primary)] mb-3">My Tasks</h2>
          {myTasks.length === 0 ? (
            <p className="text-[13px] text-[var(--text-tertiary)]">No pending tasks</p>
          ) : (
            <div className="space-y-2">
              {myTasks.slice(0, 8).map((task) => (
                <div key={task.id} className="flex items-center justify-between py-1.5 border-b border-[var(--border-subtle)] last:border-0">
                  <div className="text-[13px] text-[var(--text-primary)] truncate flex-1">{task.title}</div>
                  <Badge variant={
                    task.priority === 'critical' ? 'danger' :
                    task.priority === 'high' ? 'warning' : 'default'
                  }>{task.priority}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Activity */}
        <Card padding="md">
          <h2 className="text-[14px] font-semibold text-[var(--text-primary)] mb-3">Recent Activity</h2>
          {activity.slice(0, 8).map((event) => {
            const actor = people.find((p) => p.id === event.actorId);
            return (
              <div key={event.id} className="flex items-start gap-2 py-1.5 border-b border-[var(--border-subtle)] last:border-0">
                {actor && <Avatar name={actor.name} size="sm" />}
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] text-[var(--text-primary)]">
                    <span className="font-medium">{actor?.name || 'System'}</span>{' '}
                    {event.action}
                  </div>
                  <div className="text-[11px] text-[var(--text-tertiary)]">
                    {formatDistanceToNow(new Date(event.timestamp), { addSuffix: true })}
                  </div>
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}
