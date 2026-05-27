// file: src/lib/nav.ts
import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import {
  LayoutDashboard, ListChecks, Layers, ShieldCheck, Paperclip, TriangleAlert,
  Building2, ClipboardCheck, Siren, ScrollText, GraduationCap, Users, BarChart3,
  Settings, CircleHelp,
} from "lucide-react";

export type IconType = ComponentType<LucideProps>;

export interface NavItem {
  key: string;
  label: string;
  to: string;
  icon: IconType;
  end?: boolean;
  /** Dynamic badge source rendered next to the label. */
  badge?: "tasks";
}

export const WORKSPACE_NAV: NavItem[] = [
  { key: "overview", label: "Overview", to: "/app", icon: LayoutDashboard, end: true },
  { key: "tasks", label: "Tasks", to: "/app/tasks", icon: ListChecks, badge: "tasks" },
  { key: "frameworks", label: "Frameworks", to: "/app/frameworks", icon: Layers },
  { key: "controls", label: "Controls", to: "/app/controls", icon: ShieldCheck },
  { key: "evidence", label: "Evidence", to: "/app/evidence", icon: Paperclip },
  { key: "risks", label: "Risks", to: "/app/risks", icon: TriangleAlert },
  { key: "vendors", label: "Vendors", to: "/app/vendors", icon: Building2 },
  { key: "audits", label: "Audits", to: "/app/audits", icon: ClipboardCheck },
  { key: "incidents", label: "Incidents", to: "/app/incidents", icon: Siren },
  { key: "policies", label: "Policies", to: "/app/policies", icon: ScrollText },
  { key: "trainings", label: "Trainings", to: "/app/trainings", icon: GraduationCap },
  { key: "people", label: "People", to: "/app/people", icon: Users },
  { key: "reports", label: "Reports", to: "/app/reports", icon: BarChart3 },
];

export const ADMIN_NAV: NavItem[] = [
  { key: "settings", label: "Settings", to: "/app/settings", icon: Settings },
  { key: "help", label: "Help", to: "/app/help", icon: CircleHelp },
];

export const ALL_NAV: NavItem[] = [...WORKSPACE_NAV, ...ADMIN_NAV];

export const WORKSPACE_NAME = "Helix Demo, Inc.";
