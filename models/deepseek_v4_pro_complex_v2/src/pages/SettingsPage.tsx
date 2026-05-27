// file: src/pages/SettingsPage.tsx
import { useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Switch } from "../components/ui/Switch";
import { useToast } from "../components/ui/Toast";

const panels = [
  "Organization", "Members", "Roles", "Frameworks", "Integrations",
  "Notifications", "API Keys", "SSO", "Billing",
];

export default function SettingsPage() {
  const [activePanel, setActivePanel] = useState("Organization");
  const [dirty, setDirty] = useState(false);
  const { addToast } = useToast();

  const handleSave = () => { setDirty(false); addToast("Settings saved", "success"); };

  return (
    <div className="flex h-full">
      <nav className="w-48 border-r border-border-subtle bg-bg-surface p-3 space-y-1 flex-shrink-0">
        {panels.map((p) => (
          <button key={p} onClick={() => setActivePanel(p)}
            className={`w-full text-left px-3 py-1.5 rounded-[var(--radius-input)] text-[13px] transition-colors ${
              activePanel === p ? "bg-bg-surface-2 text-text-primary font-medium" : "text-text-secondary hover:text-text-primary"
            }`}>
            {p}
          </button>
        ))}
      </nav>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-lg">
          {activePanel === "Organization" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">Organization</h2>
              <Field label="Company name"><Input defaultValue="Acme Corp" onChange={() => setDirty(true)} /></Field>
              <Field label="Domain"><Input defaultValue="acmecorp.com" onChange={() => setDirty(true)} /></Field>
              <Field label="Default timezone"><Input defaultValue="America/New_York" onChange={() => setDirty(true)} /></Field>
            </div>
          )}
          {activePanel === "Members" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">Members</h2>
              <p className="text-[13px] text-text-secondary">15 members · 3 pending invites</p>
              <div className="space-y-2">
                {["Sarah Chen", "Marcus Webb", "Elena Rodriguez", "David Kim", "Priya Patel"].map((name) => (
                  <div key={name} className="flex items-center gap-3 p-2 rounded border border-border-subtle">
                    <div className="w-8 h-8 rounded-full bg-bg-surface-2 flex items-center justify-center text-[12px] font-medium text-text-secondary">
                      {name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <span className="text-[13px] text-text-primary flex-1">{name}</span>
                    <span className="text-[11px] text-text-tertiary">Admin</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activePanel === "Roles" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">Roles & Permissions</h2>
              {["Admin", "Compliance Manager", "Auditor", "Viewer"].map((role) => (
                <div key={role} className="flex items-center justify-between p-3 rounded border border-border-subtle">
                  <span className="text-[13px] text-text-primary">{role}</span>
                  <span className="text-[11px] text-text-tertiary">{role === "Admin" ? "Full access" : role === "Auditor" ? "Read-only + evidence" : "Limited"}</span>
                </div>
              ))}
            </div>
          )}
          {activePanel === "Frameworks" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">Frameworks Enabled</h2>
              {["SOC 2", "ISO 27001", "HIPAA", "GDPR", "PCI-DSS"].map((fw) => (
                <div key={fw} className="flex items-center justify-between p-3 rounded border border-border-subtle">
                  <span className="text-[13px] text-text-primary">{fw}</span>
                  <Switch checked={true} onChange={() => setDirty(true)} />
                </div>
              ))}
            </div>
          )}
          {activePanel === "Integrations" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">Integrations</h2>
              {["AWS", "GitHub", "Okta", "Slack", "Jira"].map((int) => (
                <div key={int} className="flex items-center justify-between p-3 rounded border border-border-subtle">
                  <span className="text-[13px] text-text-primary">{int}</span>
                  <span className="text-[11px] text-[var(--success-fg)] font-medium">Connected</span>
                </div>
              ))}
            </div>
          )}
          {activePanel === "Notifications" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">Notifications</h2>
              {["Evidence expiring", "Audit milestones", "Risk changes", "Weekly digest"].map((n) => (
                <div key={n} className="flex items-center justify-between p-3 rounded border border-border-subtle">
                  <span className="text-[13px] text-text-primary">{n}</span>
                  <Switch checked={true} onChange={() => setDirty(true)} />
                </div>
              ))}
            </div>
          )}
          {activePanel === "API Keys" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">API Keys</h2>
              {[{ name: "Production", key: "hlx_live_••••••••••••••••a1b2" }, { name: "Staging", key: "hlx_test_••••••••••••••••c3d4" }].map((k) => (
                <div key={k.name} className="flex items-center justify-between p-3 rounded border border-border-subtle">
                  <div>
                    <div className="text-[13px] text-text-primary">{k.name}</div>
                    <div className="text-[12px] text-text-secondary mono">{k.key}</div>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(k.key); addToast("Copied to clipboard", "info"); }}>Copy</Button>
                </div>
              ))}
            </div>
          )}
          {activePanel === "SSO" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">Single Sign-On</h2>
              <Field label="SAML 2.0 Endpoint"><Input defaultValue="https://auth.acmecorp.com/saml" onChange={() => setDirty(true)} /></Field>
              <Field label="Entity ID"><Input defaultValue="helixgrc" onChange={() => setDirty(true)} /></Field>
              <Switch checked={true} onChange={() => setDirty(true)} label="Enforce SSO for all users" />
            </div>
          )}
          {activePanel === "Billing" && (
            <div className="space-y-4">
              <h2 className="text-[18px] font-semibold text-text-primary">Billing</h2>
              <div className="p-4 rounded border border-border-subtle">
                <div className="text-[14px] font-semibold text-text-primary">Scale Plan</div>
                <div className="text-[13px] text-text-secondary">$1,500/month · 15 seats</div>
                <div className="text-[12px] text-text-tertiary mt-1">Next invoice: June 1, 2026</div>
              </div>
            </div>
          )}
        </div>

        {dirty && (
          <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between bg-bg-surface border-t border-border px-4 py-2">
            <span className="text-[13px] text-text-secondary">You have unsaved changes</span>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={() => setDirty(false)}>Cancel</Button>
              <Button size="sm" onClick={handleSave}>Save changes</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-1">{label}</label>
      {children}
    </div>
  );
}
