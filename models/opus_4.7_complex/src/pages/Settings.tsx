// file: src/pages/Settings.tsx
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui";
import { useToast } from "@/stores/toastStore";
import { SettingsPanel, DEFAULT_SETTINGS, type SettingsForm } from "./settings/panels";
import { cn } from "@/lib/cn";

const PANELS = [
  { id: "organization", label: "Organization" },
  { id: "members", label: "Members" },
  { id: "roles", label: "Roles & permissions" },
  { id: "frameworks", label: "Frameworks enabled" },
  { id: "integrations", label: "Integrations" },
  { id: "notifications", label: "Notifications" },
  { id: "api-keys", label: "API keys" },
  { id: "sso", label: "SSO" },
  { id: "billing", label: "Billing" },
];

export default function Settings() {
  const { panel } = useParams<{ panel: string }>();
  const current = panel ?? "organization";
  const toast = useToast();
  const [saved, setSaved] = useState<SettingsForm>(DEFAULT_SETTINGS);
  const [form, setForm] = useState<SettingsForm>(DEFAULT_SETTINGS);
  const set = (p: Partial<SettingsForm>) => setForm((f) => ({ ...f, ...p }));
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  const title = PANELS.find((p) => p.id === current)?.label ?? "Settings";

  return (
    <div>
      <PageHeader title="Settings" description="Manage your workspace, members, integrations and security" />
      <div className="flex flex-col gap-6 p-4 sm:p-6 lg:flex-row">
        <nav className="flex shrink-0 gap-1 overflow-x-auto lg:w-52 lg:flex-col" aria-label="Settings sections">
          {PANELS.map((p) => (
            <Link key={p.id} to={`/app/settings/${p.id}`}
              className={cn("whitespace-nowrap rounded-control px-2.5 py-1.5 text-[13px] font-medium transition-colors", current === p.id ? "bg-surface-2 text-primary" : "text-secondary hover:bg-surface-2 hover:text-primary")}>
              {p.label}
            </Link>
          ))}
        </nav>

        <div className="min-w-0 flex-1">
          <div className="rounded-card border border-subtle bg-surface">
            <div className="border-b border-subtle px-4 py-3"><h2 className="text-sm font-semibold text-primary">{title}</h2></div>
            <div className="px-4 py-1">
              <SettingsPanel panel={current} form={form} set={set} />
            </div>
          </div>

          {dirty && (
            <div className="sticky bottom-4 mt-4 flex items-center justify-between gap-3 rounded-card border border-strong bg-surface px-4 py-2.5 shadow-pop">
              <p className="text-[13px] text-secondary">You have unsaved changes.</p>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setForm(saved)}>Discard</Button>
                <Button variant="primary" size="sm" onClick={() => { setSaved(form); toast.success("Settings saved", "Your changes have been applied."); }}>Save changes</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
