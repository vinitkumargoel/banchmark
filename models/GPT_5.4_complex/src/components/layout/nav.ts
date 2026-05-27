import {
  AlertTriangle,
  BookCheck,
  ClipboardCheck,
  ClipboardList,
  FileBarChart2,
  FileText,
  FolderKanban,
  Frame,
  HelpCircle,
  Home,
  ReceiptText,
  Settings,
  ShieldCheck,
  Siren,
  Users,
} from "lucide-react";

export const workspaceNav = [
  { label: "Overview", href: "/app", icon: Home },
  { label: "Tasks", href: "/app/tasks", icon: ClipboardList },
  { label: "Frameworks", href: "/app/frameworks", icon: Frame },
  { label: "Controls", href: "/app/controls", icon: ShieldCheck },
  { label: "Evidence", href: "/app/evidence", icon: FolderKanban },
  { label: "Risks", href: "/app/risks", icon: AlertTriangle },
  { label: "Vendors", href: "/app/vendors", icon: ReceiptText },
  { label: "Audits", href: "/app/audits", icon: ClipboardCheck },
  { label: "Incidents", href: "/app/incidents", icon: Siren },
  { label: "Policies", href: "/app/policies", icon: FileText },
  { label: "Trainings", href: "/app/trainings", icon: BookCheck },
  { label: "People", href: "/app/people", icon: Users },
  { label: "Reports", href: "/app/reports", icon: FileBarChart2 },
] as const;

export const adminNav = [
  { label: "Settings", href: "/app/settings", icon: Settings },
  { label: "Help", href: "/app/help", icon: HelpCircle },
] as const;
