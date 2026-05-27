import { format } from 'date-fns';
import { useEntitiesStore } from '../stores/useEntitiesStore';
import { Drawer } from '../components/ui/Drawer';
import { Tabs, TabList, TabTrigger, TabContent } from '../components/ui/Tabs';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Combobox } from '../components/ui/Combobox';
import { StatusBadge } from '../components/grc/StatusBadge';
import { FrameworkChips } from '../components/grc/FrameworkChips';

interface ControlDetailDrawerProps {
  controlId: string;
  onClose: () => void;
}

export function ControlDetailDrawer({ controlId, onClose }: ControlDetailDrawerProps) {
  const controls = useEntitiesStore((s) => s.controls);
  const people = useEntitiesStore((s) => s.people);
  const evidence = useEntitiesStore((s) => s.evidence);
  const updateControl = useEntitiesStore((s) => s.updateControl);
  const control = controls.find((c) => c.id === controlId || c.controlId === controlId);

  if (!control) return null;
  const linkedEvidence = evidence.filter((e) => e.controlIds.includes(control.id));

  const frameworkKeys = [...new Set(control.frameworkRequirements.map((fr) => fr.frameworkKey))];

  return (
    <Drawer open onClose={onClose} title={control.controlId} width="560px">
      <Tabs defaultValue="overview">
        <TabList>
          <TabTrigger value="overview">Overview</TabTrigger>
          <TabTrigger value="evidence">Evidence ({linkedEvidence.length})</TabTrigger>
          <TabTrigger value="mappings">Mappings</TabTrigger>
          <TabTrigger value="activity">Activity</TabTrigger>
          <TabTrigger value="comments">Comments</TabTrigger>
        </TabList>

        <TabContent value="overview">
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)] mb-1">{control.name}</h3>
              <p className="text-[13px] text-[var(--text-secondary)]">{control.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                  Status
                </label>
                <div className="mt-1">
                  <StatusBadge status={control.status} />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                  Owner
                </label>
                <div className="mt-1">
                  <Combobox
                    options={people.map((p) => ({ value: p.id, label: p.name }))}
                    value={control.ownerId}
                    onChange={(value) => updateControl(control.id, { ownerId: value })}
                    placeholder="Select owner"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                  Review Cadence
                </label>
                <div className="mt-1 text-[13px] text-[var(--text-primary)] capitalize">
                  {control.reviewCadence}
                </div>
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                  Next Review
                </label>
                <div className="mt-1">
                  <input
                    type="date"
                    value={control.nextReview.split('T')[0]}
                    onChange={(e) => updateControl(control.id, { nextReview: new Date(e.target.value).toISOString() })}
                    className="h-8 rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-[13px] text-[var(--text-primary)]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                Frameworks
              </label>
              <div className="mt-1">
                <FrameworkChips frameworks={frameworkKeys} />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                Implementation Guidance
              </label>
              <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                {control.implementationGuidance}
              </p>
            </div>

            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                Test Procedure
              </label>
              <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                {control.testProcedure}
              </p>
            </div>
          </div>
        </TabContent>

        <TabContent value="evidence">
          <div className="space-y-2">
            {linkedEvidence.length === 0 ? (
              <p className="text-[13px] text-[var(--text-tertiary)] py-4 text-center">
                No evidence linked to this control
              </p>
            ) : (
              linkedEvidence.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-[var(--border-subtle)]"
                >
                  <div>
                    <div className="text-[13px] font-medium text-[var(--text-primary)]">{ev.name}</div>
                    <div className="text-[11px] text-[var(--text-tertiary)]">
                      Due: {format(new Date(ev.nextDue), 'MMM d, yyyy')}
                    </div>
                  </div>
                  <Badge
                    variant={
                      ev.status === 'current' ? 'success' :
                      ev.status === 'expiring_soon' ? 'warning' :
                      ev.status === 'expired' ? 'danger' : 'default'
                    }
                  >
                    {ev.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </TabContent>

        <TabContent value="mappings">
          <div className="space-y-3">
            {control.frameworkRequirements.length === 0 ? (
              <p className="text-[13px] text-[var(--text-tertiary)] py-4 text-center">
                No framework mappings
              </p>
            ) : (
              control.frameworkRequirements.map((fr, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg border border-[var(--border-subtle)]"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <FrameworkChips frameworks={[fr.frameworkKey]} />
                    <span className="font-mono text-[12px] text-[var(--text-secondary)]">
                      {fr.requirementId}
                    </span>
                  </div>
                  <div className="text-[13px] text-[var(--text-primary)]">
                    {fr.requirementName}
                  </div>
                </div>
              ))
            )}
          </div>
        </TabContent>

        <TabContent value="activity">
          <div className="space-y-2">
            {control.activity.length === 0 ? (
              <p className="text-[13px] text-[var(--text-tertiary)] py-4 text-center">
                No activity recorded
              </p>
            ) : (
              control.activity.map((event) => {
                const actor = people.find((p) => p.id === event.actorId);
                return (
                  <div key={event.id} className="flex items-start gap-2 py-2">
                    {actor && <Avatar name={actor.name} size="sm" />}
                    <div>
                      <div className="text-[13px] text-[var(--text-primary)]">
                        <span className="font-medium">{actor?.name || 'System'}</span>{' '}
                        {event.action}
                      </div>
                      <div className="text-[11px] text-[var(--text-tertiary)]">
                        {format(new Date(event.timestamp), 'MMM d, yyyy h:mm a')}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </TabContent>

        <TabContent value="comments">
          <div className="text-[13px] text-[var(--text-tertiary)] py-4 text-center">
            Comments feature coming soon
          </div>
        </TabContent>
      </Tabs>
    </Drawer>
  );
}
