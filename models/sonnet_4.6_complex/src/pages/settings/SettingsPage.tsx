import { useState } from "react";
import { clsx } from "clsx";
import { useUiStore } from "../../stores/uiStore";
import { Button } from "../../components/ui/Button";
import { Badge as UiBadge } from "../../components/ui/Badge";
import { Switch } from "../../components/ui/Switch";
import { Select } from "../../components/ui/Select";
import { Input } from "../../components/ui/Input";
import { useToast } from "../../components/ui/Toast";
import { CURRENT_USER } from "../../data/people";

const PANELS = [
  { id: "appearance", label: "Appearance" },
  { id: "notifications", label: "Notifications" },
  { id: "profile", label: "Profile" },
  { id: "security", label: "Security" },
  { id: "integrations", label: "Integrations" },
  { id: "data", label: "Data & Privacy" },
  { id: "shortcuts", label: "Keyboard Shortcuts" },
  { id: "team", label: "Team" },
  { id: "billing", label: "Plan & Billing" },
];

const SHORTCUT_LIST = [
  { key: "⌘K", label: "Open command palette" },
  { key: "?", label: "Show keyboard shortcuts" },
  { key: "G then D", label: "Go to Overview (Dashboard)" },
  { key: "G then C", label: "Go to Controls" },
  { key: "G then R", label: "Go to Risks" },
  { key: "G then V", label: "Go to Vendors" },
  { key: "G then A", label: "Go to Audits" },
  { key: "G then I", label: "Go to Incidents" },
  { key: "G then P", label: "Go to Policies" },
  { key: "G then T", label: "Go to Tasks" },
  { key: "Escape", label: "Close modal/drawer/palette" },
  { key: "J / K", label: "Navigate list rows (up/down)" },
  { key: "Enter", label: "Open selected row" },
];

export default function SettingsPage() {
  const [activePanel, setActivePanel] = useState("appearance");
  const { theme, density, setTheme, setDensity, notifications, markAllRead } = useUiStore();
  const addToast = useToast();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    addToast({ title: "Settings saved", variant: "success" });
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-52 shrink-0 border-r border-[var(--border-subtle)] flex flex-col">
        <div className="px-4 py-4 border-b border-[var(--border-subtle)]">
          <h1 className="text-base font-semibold text-[var(--text-primary)]">Settings</h1>
        </div>
        <nav className="flex-1 py-2 overflow-y-auto">
          {PANELS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePanel(p.id)}
              className={clsx(
                "w-full text-left px-4 py-2 text-sm transition-colors",
                activePanel === p.id
                  ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)] font-medium"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
              )}
            >
              {p.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-xl px-8 py-6 space-y-6">

            {activePanel === "appearance" && (
              <>
                <div>
                  <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Appearance</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-medium text-[var(--text-secondary)] block mb-2">Theme</label>
                      <div className="flex items-center gap-2">
                        {(["light", "dark", "system"] as const).map((t) => (
                          <button
                            key={t}
                            onClick={() => setTheme(t)}
                            className={clsx(
                              "px-4 py-2 rounded-[6px] text-sm border capitalize transition-colors",
                              theme === t
                                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                                : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[var(--text-secondary)] block mb-2">Density</label>
                      <div className="flex items-center gap-2">
                        {(["comfortable", "compact"] as const).map((d) => (
                          <button
                            key={d}
                            onClick={() => setDensity(d)}
                            className={clsx(
                              "px-4 py-2 rounded-[6px] text-sm border capitalize transition-colors",
                              density === d
                                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                                : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                            )}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-[var(--text-tertiary)] mt-1">Compact reduces row heights for denser data display.</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activePanel === "notifications" && (
              <>
                <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Notifications</h2>
                <div className="space-y-3">
                  {[
                    { label: "Control status changes", description: "When a control you own changes status", defaultOn: true },
                    { label: "Evidence expiring", description: "When evidence linked to your controls is expiring", defaultOn: true },
                    { label: "New audit findings", description: "When findings are created in audits you lead", defaultOn: true },
                    { label: "Risk score changes", description: "When risks you own have score changes", defaultOn: false },
                    { label: "Task assignments", description: "When tasks are assigned to you", defaultOn: true },
                    { label: "Comment mentions", description: "When you are @mentioned in a comment", defaultOn: true },
                    { label: "Weekly digest", description: "Weekly summary of GRC activity", defaultOn: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)] last:border-0">
                      <div>
                        <p className="text-sm text-[var(--text-primary)]">{item.label}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">{item.description}</p>
                      </div>
                      <Switch defaultChecked={item.defaultOn} onChange={() => {}} />
                    </div>
                  ))}
                </div>
                {notifications.some((n) => !n.read) && (
                  <Button variant="secondary" size="sm" onClick={markAllRead}>Mark all as read</Button>
                )}
              </>
            )}

            {activePanel === "profile" && (
              <>
                <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Profile</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Full Name" defaultValue={CURRENT_USER.name} fullWidth />
                    <Input label="Email" type="email" defaultValue={CURRENT_USER.email} fullWidth />
                  </div>
                  <Input label="Role" defaultValue={CURRENT_USER.role} fullWidth />
                  <Input label="Department" defaultValue={CURRENT_USER.department} fullWidth />
                  <Select label="Time Zone" value="America/New_York" onChange={() => {}} fullWidth options={[
                    { value: "America/New_York", label: "Eastern Time (ET)" },
                    { value: "America/Chicago", label: "Central Time (CT)" },
                    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
                    { value: "Europe/London", label: "London (GMT)" },
                    { value: "Europe/Paris", label: "Paris (CET)" },
                  ]} />
                </div>
              </>
            )}

            {activePanel === "security" && (
              <>
                <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Security</h2>
                <div className="space-y-4">
                  <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">Multi-factor Authentication</p>
                        <p className="text-xs text-[var(--text-tertiary)]">Required by your organization policy</p>
                      </div>
                      <Badge variant="success">Enabled</Badge>
                    </div>
                  </div>
                  <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">SSO via Okta</p>
                        <p className="text-xs text-[var(--text-tertiary)]">Single sign-on is active</p>
                      </div>
                      <Badge variant="success">Active</Badge>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm">Change password</Button>
                  <div>
                    <p className="text-xs font-medium text-[var(--text-secondary)] mb-2">Active Sessions</p>
                    {[
                      { device: "MacBook Pro · Chrome", location: "San Francisco, CA", current: true },
                      { device: "iPhone 15 · Safari", location: "San Francisco, CA", current: false },
                    ].map((s) => (
                      <div key={s.device} className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)] last:border-0">
                        <div>
                          <p className="text-xs text-[var(--text-primary)]">{s.device}</p>
                          <p className="text-[10px] text-[var(--text-tertiary)]">{s.location} {s.current && "· Current session"}</p>
                        </div>
                        {!s.current && <button className="text-xs text-[var(--danger-fg)]">Revoke</button>}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activePanel === "integrations" && (
              <>
                <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Integrations</h2>
                <div className="space-y-3">
                  {[
                    { name: "Jira", description: "Sync tasks with Jira issues", status: "connected" },
                    { name: "Slack", description: "Send notifications to Slack channels", status: "connected" },
                    { name: "GitHub", description: "Link code commits to controls", status: "disconnected" },
                    { name: "AWS Security Hub", description: "Import findings from AWS Security Hub", status: "disconnected" },
                    { name: "Okta", description: "Identity provider for access reviews", status: "connected" },
                  ].map((integration) => (
                    <div key={integration.name} className="flex items-center justify-between p-3 rounded-[6px] border border-[var(--border)]">
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{integration.name}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">{integration.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={integration.status === "connected" ? "success" : "default"}>{integration.status}</Badge>
                        <Button variant="ghost" size="sm">{integration.status === "connected" ? "Configure" : "Connect"}</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activePanel === "data" && (
              <>
                <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Data &amp; Privacy</h2>
                <div className="space-y-4">
                  <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                    <p className="text-sm font-medium text-[var(--text-primary)] mb-1">Data Residency</p>
                    <p className="text-xs text-[var(--text-tertiary)] mb-2">Your data is stored in the US-East-1 region.</p>
                    <Badge variant="default">US-East-1 (N. Virginia)</Badge>
                  </div>
                  <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                    <p className="text-sm font-medium text-[var(--text-primary)] mb-1">Data Retention</p>
                    <p className="text-xs text-[var(--text-tertiary)]">Audit logs are retained for 7 years. Activity data retained for 2 years.</p>
                  </div>
                  <Button variant="secondary" size="sm">Request data export</Button>
                </div>
              </>
            )}

            {activePanel === "shortcuts" && (
              <>
                <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Keyboard Shortcuts</h2>
                <div className="divide-y divide-[var(--border-subtle)]">
                  {SHORTCUT_LIST.map((s) => (
                    <div key={s.key} className="flex items-center justify-between py-2">
                      <span className="text-sm text-[var(--text-secondary)]">{s.label}</span>
                      <kbd className="px-2 py-0.5 rounded bg-[var(--bg-surface-2)] border border-[var(--border)] text-xs font-mono text-[var(--text-primary)]">{s.key}</kbd>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activePanel === "team" && (
              <>
                <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Team Management</h2>
                <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-4 space-y-2">
                  <p className="text-sm font-medium text-[var(--text-primary)]">Organization: Helix Security Inc.</p>
                  <p className="text-xs text-[var(--text-tertiary)]">15 members · Pro plan</p>
                </div>
                <Button variant="secondary" size="sm">Invite team member</Button>
              </>
            )}

            {activePanel === "billing" && (
              <>
                <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Plan &amp; Billing</h2>
                <div className="rounded-[6px] border border-[var(--accent)] bg-[var(--bg-surface)] p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">Pro Plan</span>
                    <Badge variant="success">Active</Badge>
                  </div>
                  <p className="text-xs text-[var(--text-tertiary)]">$299/mo · Up to 25 users · All frameworks · Priority support</p>
                </div>
                <Button variant="secondary" size="sm">Manage billing</Button>
              </>
            )}
          </div>
        </div>

        {/* Sticky save bar */}
        {["profile", "notifications", "appearance"].includes(activePanel) && (
          <div className="border-t border-[var(--border-subtle)] px-8 py-3 flex items-center justify-between bg-[var(--bg-app)]">
            <p className="text-xs text-[var(--text-tertiary)]">Changes are saved automatically or click to save.</p>
            <Button onClick={handleSave} size="sm" disabled={saved}>
              {saved ? "Saved" : "Save changes"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

const Badge = UiBadge;
