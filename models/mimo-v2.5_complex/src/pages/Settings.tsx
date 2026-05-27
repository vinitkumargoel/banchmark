import { useState } from 'react';
import { Building2, Users, Shield, Puzzle, Bell, Key, Lock, CreditCard, Globe } from 'lucide-react';
import clsx from 'clsx';
import { Switch } from '../components/ui/Switch';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const settingsPanels = [
  { id: 'org', label: 'Organization', icon: Building2 },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'roles', label: 'Roles & Permissions', icon: Shield },
  { id: 'frameworks', label: 'Frameworks', icon: Globe },
  { id: 'integrations', label: 'Integrations', icon: Puzzle },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'sso', label: 'SSO', icon: Lock },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

export default function Settings() {
  const [activePanel, setActivePanel] = useState('org');

  return (
    <div className="flex h-full">
      {/* Left nav */}
      <div className="w-56 border-r border-[var(--border-subtle)] p-3 shrink-0">
        <h2 className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)] mb-2 px-2">
          Settings
        </h2>
        {settingsPanels.map((panel) => {
          const Icon = panel.icon;
          return (
            <button
              key={panel.id}
              onClick={() => setActivePanel(panel.id)}
              className={clsx(
                'flex items-center gap-2 w-full rounded-[6px] px-2.5 py-1.5 text-[13px] transition-colors',
                activePanel === panel.id
                  ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)] font-medium'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]',
              )}
            >
              <Icon className="h-4 w-4" />
              {panel.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {activePanel === 'org' && (
          <div className="max-w-lg space-y-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Organization Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[var(--text-primary)] mb-1">Organization Name</label>
                <Input defaultValue="Helix Demo, Inc." />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[var(--text-primary)] mb-1">Domain</label>
                <Input defaultValue="helixdemo.com" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-medium text-[var(--text-primary)]">Two-Factor Authentication</div>
                  <div className="text-[12px] text-[var(--text-tertiary)]">Require 2FA for all members</div>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-medium text-[var(--text-primary)]">Public Audit Portal</div>
                  <div className="text-[12px] text-[var(--text-tertiary)]">Allow auditors to view compliance status</div>
                </div>
                <Switch />
              </div>
            </div>
            <div className="sticky bottom-0 bg-[var(--bg-app)] py-3 border-t border-[var(--border-subtle)]">
              <Button>Save changes</Button>
            </div>
          </div>
        )}

        {activePanel === 'api' && (
          <div className="max-w-lg space-y-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">API Keys</h2>
            <div className="space-y-3">
              {[
                { name: 'Production API Key', key: 'hgrc_prod_••••••••••••••••', created: 'Jan 15, 2025' },
                { name: 'Staging API Key', key: 'hgrc_stg_••••••••••••••••', created: 'Mar 22, 2025' },
              ].map((apiKey) => (
                <div key={apiKey.name} className="flex items-center justify-between p-3 rounded-lg border border-[var(--border-subtle)]">
                  <div>
                    <div className="text-[13px] font-medium text-[var(--text-primary)]">{apiKey.name}</div>
                    <div className="text-[12px] font-mono text-[var(--text-tertiary)]">{apiKey.key}</div>
                  </div>
                  <div className="text-[11px] text-[var(--text-tertiary)]">Created {apiKey.created}</div>
                </div>
              ))}
            </div>
            <Button variant="secondary">Generate new key</Button>
          </div>
        )}

        {!['org', 'api'].includes(activePanel) && (
          <div className="max-w-lg">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
              {settingsPanels.find((p) => p.id === activePanel)?.label}
            </h2>
            <p className="text-[13px] text-[var(--text-secondary)]">
              Settings panel content coming in Task 11
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
