import {
  BellRing,
  BookCopy,
  Boxes,
  FileBarChart2,
  FileText,
  Flag,
  Gauge,
  GraduationCap,
  HelpCircle,
  Settings,
  ShieldCheck,
  Siren,
  Target,
  Users,
  Workflow
} from "lucide-react";

export const workspaceNav = [
  { path: "/app", label: "Overview", icon: Gauge },
  { path: "/app/tasks", label: "Tasks", icon: Workflow },
  { path: "/app/frameworks", label: "Frameworks", icon: ShieldCheck },
  { path: "/app/controls", label: "Controls", icon: Boxes },
  { path: "/app/evidence", label: "Evidence", icon: FileText },
  { path: "/app/risks", label: "Risks", icon: Target },
  { path: "/app/vendors", label: "Vendors", icon: BookCopy },
  { path: "/app/audits", label: "Audits", icon: BellRing },
  { path: "/app/incidents", label: "Incidents", icon: Siren },
  { path: "/app/policies", label: "Policies", icon: Flag },
  { path: "/app/trainings", label: "Trainings", icon: GraduationCap },
  { path: "/app/people", label: "People", icon: Users },
  { path: "/app/reports", label: "Reports", icon: FileBarChart2 }
];

export const adminNav = [
  { path: "/app/settings", label: "Settings", icon: Settings },
  { path: "/app/help", label: "Help", icon: HelpCircle }
];
