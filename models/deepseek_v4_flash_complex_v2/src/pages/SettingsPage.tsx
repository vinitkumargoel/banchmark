/* file: src/pages/SettingsPage.tsx */

import { useState } from 'react';
import { Card } from '../components/ui/Card.tsx';
import { Input } from '../components/ui/Input.tsx';
import { Switch } from '../components/ui/Switch.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Badge } from '../components/ui/Badge.tsx';

import { Copy, Eye, EyeOff } from 'lucide-react';

const panels = [
  { id: 'org', label: 'Organization' },
  { id: 'members', label: 'Members' },
  { id: 'roles', label: 'Roles & Permissions' },
  { id: 'frameworks', label: 'Frameworks Enabled' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'apikeys', label: 'API Keys' },
  { id: 'sso', label: 'SSO' },
  { id: 'billing', label: 'Billing' },
];

export default function SettingsPage() {
  const [activePanel, setActivePanel] = useState('org');
  const [dirty, setDirty] = useState(false);
  const [apiKeyRevealed, setApiKeyRevealed] = useState(false);

  const markDirty = () => setDirty(true);

  return (
    <div className="p-6 flex gap-6">
      {/* Sidebar */}
      <nav className="w-48 flex-shrink-0 space-y-1">
        {panels.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePanel(p.id)}
            className={`w-full text-left px-3 py-1.5 text-[13px] rounded-[6px] transition-colors ${
              activePanel === p.id
                ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)] font-medium'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <div className="flex-1 max-w-2xl">
        <Card>
          <h2 className="text-[16px] font-semibold text-[var(--text-primary)] mb-4">{panels.find((p) => p.id === activePanel)?.label}</h2>

          {activePanel === 'org' && (
            <div className="space-y-4">
              <Input label="Company name" defaultValue="Helix Demo, Inc." onChange={markDirty} />
              <Input label="Industry" defaultValue="B2B SaaS" onChange={markDirty} />
              <Input label="Tax ID" defaultValue="XX-XXXXXXX" onChange={markDirty} />
            </div>
          )}

          {activePanel === 'members' && (
            <div className="text-[13px] text-[var(--text-secondary)]">Member management panel. 15 active members.</div>
          )}

          {activePanel === 'roles' && (
            <div className="space-y-3">
              {['Admin', 'Editor', 'Viewer', 'Auditor'].map((role) => (
                <div key={role} className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
                  <span className="text-[13px] text-[var(--text-primary)]">{role}</span>
                  <Badge size="sm">{3} users</Badge>
                </div>
              ))}
            </div>
          )}

          {activePanel === 'frameworks' && (
            <div className="space-y-3">
              {['SOC 2', 'ISO 27001', 'HIPAA', 'GDPR', 'PCI DSS'].map((fw) => (
                <div key={fw} className="flex items-center justify-between">
                  <span className="text-[13px] text-[var(--text-primary)]">{fw}</span>
                  <Switch checked={true} onChange={markDirty} />
                </div>
              ))}
            </div>
          )}

          {activePanel === 'integrations' && (
            <div className="space-y-3">
              {['Slack', 'Jira', 'Datadog', 'Sentry', 'Okta'].map((int) => (
                <div key={int} className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
                  <span className="text-[13px] text-[var(--text-primary)]">{int}</span>
                  <Switch checked={int === 'Slack' || int === 'Jira'} onChange={markDirty} />
                </div>
              ))}
            </div>
          )}

          {activePanel === 'notifications' && (
            <div className="space-y-3">
              {['Audit reminders', 'Evidence expiry', 'Risk review due', 'Incident alerts'].map((n) => (
                <div key={n} className="flex items-center justify-between">
                  <span className="text-[13px] text-[var(--text-primary)]">{n}</span>
                  <Switch checked={true} onChange={markDirty} />
                </div>
              ))}
            </div>
          )}

          {activePanel === 'apikeys' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 bg-[var(--bg-surface-2)] rounded-[6px] px-3 py-2 font-mono text-[13px]">
                <span className="flex-1">
                  {apiKeyRevealed ? 'hgrc_live_sk_7xK9mP2qR4vW8nJ3bL5cF1tY6' : 'hgrc_live_sk_7xK9••••••••••••••••••••'}
                </span>
                <button onClick={() => setApiKeyRevealed(!apiKeyRevealed)} className="p-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
                  {apiKeyRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button onClick={() => navigator.clipboard.writeText('hgrc_live_sk_7xK9mP2qR4vW8nJ3bL5cF1tY6')} className="p-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
                  <Copy size={14} />
                </button>
              </div>
              <p className="text-[11px] text-[var(--text-tertiary)]">This key has full access to your workspace. Keep it secure.</p>
            </div>
          )}

          {activePanel === 'sso' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[var(--text-primary)]">SAML/SSO</span>
                <Switch checked={false} onChange={markDirty} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[var(--text-primary)]">SCIM provisioning</span>
                <Switch checked={false} onChange={markDirty} />
              </div>
            </div>
          )}

          {activePanel === 'billing' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[var(--text-primary)]">Current plan</span>
                <Badge variant="info">Scale</Badge>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[var(--text-primary)]">Monthly spend</span>
                <span className="text-[var(--text-secondary)] tabular-nums">$2,400/mo</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[var(--text-primary)]">Evidence items</span>
                <span className="text-[var(--text-secondary)] tabular-nums">11,420 / 15,000</span>
              </div>
            </div>
          )}

          {dirty && (
            <div className="sticky bottom-0 mt-6 pt-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <Button onClick={() => setDirty(false)}>Save changes</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}