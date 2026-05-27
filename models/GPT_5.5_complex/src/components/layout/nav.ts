import {
  AlertTriangle, BookOpen, Building2, ClipboardCheck, FileBarChart, FileText,
  GraduationCap, HelpCircle, Home, ListTodo, Settings, ShieldCheck, Users, Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = { label: string; path: string; icon: LucideIcon; section: "workspace" | "admin" };

export const navItems: NavItem[] = [
  { label: "Overview", path: "/app", icon: Home, section: "workspace" },
  { label: "Tasks", path: "/app/tasks", icon: ListTodo, section: "workspace" },
  { label: "Frameworks", path: "/app/frameworks", icon: ShieldCheck, section: "workspace" },
  { label: "Controls", path: "/app/controls", icon: Workflow, section: "workspace" },
  { label: "Evidence", path: "/app/evidence", icon: ClipboardCheck, section: "workspace" },
  { label: "Risks", path: "/app/risks", icon: AlertTriangle, section: "workspace" },
  { label: "Vendors", path: "/app/vendors", icon: Building2, section: "workspace" },
  { label: "Audits", path: "/app/audits", icon: FileText, section: "workspace" },
  { label: "Incidents", path: "/app/incidents", icon: BookOpen, section: "workspace" },
  { label: "Policies", path: "/app/policies", icon: FileText, section: "workspace" },
  { label: "Trainings", path: "/app/trainings", icon: GraduationCap, section: "workspace" },
  { label: "People", path: "/app/people", icon: Users, section: "workspace" },
  { label: "Reports", path: "/app/reports", icon: FileBarChart, section: "workspace" },
  { label: "Settings", path: "/app/settings", icon: Settings, section: "admin" },
  { label: "Help", path: "/app/help", icon: HelpCircle, section: "admin" },
];
