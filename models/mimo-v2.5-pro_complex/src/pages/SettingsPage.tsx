import { useState } from "react";
import {
  Building2, Users, Shield, Layers, Link, Bell, Key, Lock, CreditCard, Copy, Eye, EyeOff,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Switch } from "../components/ui/Switch";

import { Badge } from "../components/ui/Badge";
import { useToast } from "../components/ui/Toast";

const panels = [
  { id: "org", label: "Organization", icon: <Building2 className="w-4 h-4" /> },
  { id: "members", label: "Members", icon: <Users className="w-4 h-4" /> },
  { id: "roles", label: "Roles & Permissions", icon: <Shield className="w-4 h-4" /> },
  { id: "frameworks", label: "Frameworks Enabled", icon: <Layers className="w-4 h-4" /> },
  { id: "integrations", label: "Integrations", icon: <Link className="w-4 h-4" /> },
  { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" /> },
  { id: "api-keys", label: "API Keys", icon: <Key className="w-4 h-4" /> },
  { id: "sso", label: "SSO", icon: <Lock className="w-4 h-4" /> },
  { id: "billing", label: "Billing", icon: <CreditCard className="w-4 h-4" /> },
];

export default function SettingsPage() {
  const [activePanel, setActivePanel] = useState("org");
  const [isDirty, setIsDirty] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    toast("Settings saved successfully", "success");
    setIsDirty(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Settings</h1>
        {isDirty && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 bg-[var(--bg-surface)] border border-[var(--border)] rounded-[var(--radius-card)] shadow-[var(--shadow-overlay)]">
            <span className="text-sm text-[var(--text-primary)]">You have unsaved changes</span>
            <Button size="sm" onClick={handleSave}>Save changes</Button>
            <Button variant="ghost" size="sm" onClick={() => setIsDirty(false)}>Discard</Button>
          </div>
        )}
      </div>

      <div className="flex gap-6">
        {/* Sub-nav */}
        <nav className="w-48 shrink-0 space-y-1">
          {panels.map((panel) => (
            <button
              key={panel.id}
              onClick={() => setActivePanel(panel.id)}
              className={`flex items-center gap-2 w-full px-3 py-2 text-sm rounded-md transition-colors ${
                activePanel === panel.id
                  ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)] font-medium"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
              }`}
            >
              {panel.icon}
              {panel.label}
            </button>
          ))}
        </nav>

        {/* Panel content */}
        <div className="flex-1">
          {activePanel === "org" && (
            <Card>
              <CardContent>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Organization</h3>
                <div className="space-y-4 max-w-md">
                  <Input label="Organization Name" defaultValue="Helix Demo, Inc." onChange={() => setIsDirty(true)} />
                  <Input label="Website" defaultValue="https://helixdemo.com" onChange={() => setIsDirty(true)} />
                  <Input label="Industry" defaultValue="B2B SaaS" onChange={() => setIsDirty(true)} />
                </div>
              </CardContent>
            </Card>
          )}

          {activePanel === "members" && (
            <Card>
              <CardContent>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Team Members</h3>
                <p className="text-sm text-[var(--text-secondary)]">15 members across 5 departments</p>
              </CardContent>
            </Card>
          )}

          {activePanel === "roles" && (
            <Card>
              <CardContent>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Roles & Permissions</h3>
                <div className="space-y-3">
                  {["Admin", "Security Manager", "GRC Analyst", "Auditor", "Viewer"].map((role) => (
                    <div key={role} className="flex items-center justify-between p-3 rounded-md border border-[var(--border-subtle)]">
                      <span className="text-sm font-medium text-[var(--text-primary)]">{role}</span>
                      <Badge variant="outline">Edit</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activePanel === "frameworks" && (
            <Card>
              <CardContent>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Enabled Frameworks</h3>
                <div className="space-y-3">
                  {["SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR", "PCI DSS"].map((fw) => (
                    <div key={fw} className="flex items-center justify-between p-3 rounded-md border border-[var(--border-subtle)]">
                      <span className="text-sm font-medium text-[var(--text-primary)]">{fw}</span>
                      <Switch checked={true} onChange={() => setIsDirty(true)} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activePanel === "integrations" && (
            <Card>
              <CardContent>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Integrations</h3>
                <div className="space-y-3">
                  {[
                    { name: "Slack", status: "Connected" },
                    { name: "Jira", status: "Connected" },
                    { name: "GitHub", status: "Not connected" },
                    { name: "AWS", status: "Connected" },
                  ].map((int) => (
                    <div key={int.name} className="flex items-center justify-between p-3 rounded-md border border-[var(--border-subtle)]">
                      <span className="text-sm font-medium text-[var(--text-primary)]">{int.name}</span>
                      <Badge variant={int.status === "Connected" ? "success" : "default"}>{int.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activePanel === "notifications" && (
            <Card>
              <CardContent>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Notification Preferences</h3>
                <div className="space-y-3">
                  {[
                    { label: "Evidence expiring reminders", default: true },
                    { label: "Audit milestone alerts", default: true },
                    { label: "Risk status changes", default: true },
                    { label: "Task assignments", default: true },
                    { label: "Weekly digest email", default: false },
                  ].map((n) => (
                    <div key={n.label} className="flex items-center justify-between p-3 rounded-md border border-[var(--border-subtle)]">
                      <span className="text-sm text-[var(--text-primary)]">{n.label}</span>
                      <Switch checked={n.default} onChange={() => setIsDirty(true)} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activePanel === "api-keys" && <ApiKeysPanel onDirty={() => setIsDirty(true)} />}

          {activePanel === "sso" && (
            <Card>
              <CardContent>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">SSO Configuration</h3>
                <div className="space-y-4 max-w-md">
                  <Switch label="Enable SSO" checked={false} onChange={() => setIsDirty(true)} />
                  <Input label="SAML Entity ID" placeholder="https://idp.example.com/saml" onChange={() => setIsDirty(true)} />
                  <Input label="SAML SSO URL" placeholder="https://idp.example.com/sso" onChange={() => setIsDirty(true)} />
                </div>
              </CardContent>
            </Card>
          )}

          {activePanel === "billing" && (
            <Card>
              <CardContent>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Billing</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Plan</span>
                    <Badge variant="info">Scale</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Evidence items used</span>
                    <span className="text-sm font-medium tabular-nums">11,420 / 15,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Next billing date</span>
                    <span className="text-sm text-[var(--text-primary)]">June 1, 2026</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function ApiKeysPanel({ onDirty: _onDirty }: { onDirty: () => void }) {
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  const keys = [
    { id: "key1", name: "Production API Key", key: "hgrc_prod_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6", created: "2025-01-15" },
    { id: "key2", name: "Staging API Key", key: "hgrc_stag_z9y8x7w6v5u4t3s2r1q0p9o8n7m6l5k4", created: "2025-03-20" },
  ];

  const copyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    toast("API key copied to clipboard", "success");
  };

  return (
    <Card>
      <CardContent>
        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">API Keys</h3>
        <div className="space-y-3">
          {keys.map((k) => (
            <div key={k.id} className="flex items-center gap-3 p-3 rounded-md border border-[var(--border-subtle)]">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[var(--text-primary)]">{k.name}</p>
                <p className="text-xs font-mono text-[var(--text-tertiary)] truncate">
                  {revealed.has(k.id) ? k.key : "••••••••••••••••••••••••••••••••"}
                </p>
                <p className="text-xs text-[var(--text-tertiary)] mt-1">Created: {k.created}</p>
              </div>
              <button
                onClick={() => {
                  setRevealed((prev) => {
                    const next = new Set(prev);
                    if (next.has(k.id)) next.delete(k.id);
                    else next.add(k.id);
                    return next;
                  });
                }}
                className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                aria-label={revealed.has(k.id) ? "Hide key" : "Reveal key"}
              >
                {revealed.has(k.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button
                onClick={() => copyKey(k.key)}
                className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                aria-label="Copy key"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
