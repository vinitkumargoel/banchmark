import { useMemo, useState } from 'react';
import { Drawer } from '@/components/ui/Drawer';
import { TabsBar } from '@/components/ui/Tabs';
import { useEntitiesStore } from '@/stores/entities';
import { useUiStore } from '@/stores/ui';
import { Avatar } from '@/components/ui/Avatar';
import { ControlStatusBadge, EntityId, EvidenceStatusBadge } from '@/components/grc/Tokens';
import { useToast } from '@/components/ui/Toast';
import { Input } from '@/components/ui/Input';
import { Combobox } from '@/components/ui/Combobox';
import { Textarea } from '@/components/ui/Textarea';
import { Checkbox } from '@/components/ui/Checkbox';

export function ControlDrawer() {
  const openDrawer = useUiStore((state) => state.openDrawer);
  const setOpenDrawer = useUiStore((state) => state.setOpenDrawer);
  const people = useEntitiesStore((state) => state.people);
  const controls = useEntitiesStore((state) => state.controls);
  const updateOwner = useEntitiesStore((state) => state.updateControlOwner);
  const updateNextReview = useEntitiesStore((state) => state.updateControlNextReview);
  const setActivity = useEntitiesStore((state) => state.addControlComment);
  const { showToast } = useToast();

  const id = openDrawer?.startsWith('control:') ? openDrawer.replace('control:', '') : '';
  const control = id ? controls[id] : undefined;
  const [tab, setTab] = useState('overview');
  const comments = useMemo(() => control?.activity ?? [], [control]);

  const ownerOptions = Object.values(people).map((person) => ({ id: person.id, label: person.name }));

  if (!control) {
    return null;
  }

  const close = () => setOpenDrawer(null);

  return (
    <Drawer open onClose={close}>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs text-[var(--text-tertiary)]">{control.id}</div>
            <h2 className="text-lg font-semibold">{control.name}</h2>
            <ControlStatusBadge status={control.status} />
          </div>
          <div className="text-right text-xs"><Avatar name={people[control.ownerId]?.name ?? ''} /></div>
        </div>
        <TabsBar
          tabs={['Overview', 'Evidence', 'Mappings', 'Activity', 'Comments']}
          value={tab}
          onChange={setTab}
        >
          <div>
            {tab === 'Overview' ? (
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-xs text-[var(--text-tertiary)]">Owner</div>
                  <Combobox
                    options={ownerOptions}
                    value={control.ownerId}
                    placeholder="Change owner"
                    onSelect={(option) => {
                      updateOwner(control.id, option.id, 'person-01');
                      showToast('Owner updated', 'success');
                    }}
                  />
                </div>
                <Input
                  type="date"
                  value={(control.nextReview ?? '').slice(0, 10)}
                  onChange={(event) => {
                    updateNextReview(control.id, event.target.value, 'person-01');
                  }}
                />
                <Textarea rows={5} value={control.description} readOnly />
              </div>
            ) : null}
            {tab === 'Evidence' ? (
              <div className="text-sm">{control.evidenceCount} linked evidence records</div>
            ) : null}
            {tab === 'Activity' ? (
              <ul className="space-y-2">
                {control.activity.map((event) => (
                  <li key={event.id} className="border-b border-[var(--border)] pb-2 text-sm">{event.message}</li>
                ))}
              </ul>
            ) : null}
            {tab === 'Comments' ? (
              <CommentComposer onSubmit={(message) => setActivity(control.id, 'person-01', message)} />
            ) : null}
            {tab === 'Mappings' ? <div className="text-sm">Mapped to {control.framework_requirements.length} requirements</div> : null}
          </div>
        </TabsBar>
      </div>
    </Drawer>
  );
}

function CommentComposer({ onSubmit }: { onSubmit: (text: string) => void }) {
  const [comment, setComment] = useState('');
  return (
    <div className="space-y-2">
      <Textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Type a comment and press Enter" />
      <button
        className="text-sm"
        onClick={() => {
          if (!comment.trim()) {
            return;
          }
          onSubmit(comment);
          setComment('');
        }}
      >
        Add comment
      </button>
    </div>
  );
}
