import { Dialog } from '@/components/ui/Dialog';
import { KbdHint } from '@/components/ui/KbdHint';

interface Props {
  open: boolean;
  onClose: () => void;
}

type ShortcutGroup = [string, string];

type ShortcutGroups = {
  navigation: ShortcutGroup[];
  actions: ShortcutGroup[];
};

const groups: ShortcutGroups = {
  navigation: [
    ['g o', 'Overview'],
    ['g c', 'Controls'],
    ['g r', 'Risks'],
    ['g v', 'Vendors'],
    ['g t', 'Tasks'],
    ['g a', 'Audits'],
    ['g i', 'Incidents'],
    ['g p', 'Policies'],
    ['g s', 'Settings'],
  ],
  actions: [
    ['c', 'Context create'],
    ['/ ', 'Focus page search'],
    ['[', 'Toggle sidebar'],
    ['Esc', 'Close top overlay'],
    ['?', 'Open shortcuts'],
  ],
};

export function ShortcutsHelp({ open, onClose }: Props) {
  return (
    <Dialog open={open} onClose={onClose} title="Keyboard shortcuts">
      <div className="space-y-4 text-sm">
        <section>
          <h4 className="mb-2 font-semibold">Navigation</h4>
          {groups.navigation.map(([key, label]) => (
            <div key={key} className="flex justify-between py-1">
              <span>{label}</span>
              <KbdHint keys={key.split(' ')} />
            </div>
          ))}
        </section>
        <section>
          <h4 className="mb-2 font-semibold">Actions</h4>
          {groups.actions.map(([key, label]) => (
            <div key={key} className="flex justify-between py-1">
              <span>{label}</span>
              <KbdHint keys={key.split(' ')} />
            </div>
          ))}
        </section>
      </div>
    </Dialog>
  );
}
