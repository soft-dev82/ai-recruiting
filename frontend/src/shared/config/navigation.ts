import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Users,
  Trophy,
  Sparkles,
  BarChart3,
  FileSpreadsheet,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { UserRole } from "@/shared/types";

export interface NavItem {
  label: string;
  icon: LucideIcon;
  to: string;
  roles?: UserRole[];
  section: NavSection;
}

export type NavSection = "Workspace" | "Intelligence" | "System";

export const NAV_SECTIONS: NavSection[] = ["Workspace", "Intelligence", "System"];

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/dashboard", section: "Workspace" },
  { label: "Jobs", icon: Briefcase, to: "/jobs", section: "Workspace" },
  {
    label: "Resumes",
    icon: FileText,
    to: "/resumes",
    section: "Workspace",
    roles: ["admin", "recruiter"],
  },
  { label: "Candidates", icon: Users, to: "/candidates", section: "Workspace" },
  { label: "Rankings", icon: Trophy, to: "/rankings", section: "Intelligence" },
  { label: "AI Insights", icon: Sparkles, to: "/ai-insights", section: "Intelligence" },
  { label: "Analytics", icon: BarChart3, to: "/analytics", section: "Intelligence" },
  { label: "Reports", icon: FileSpreadsheet, to: "/reports", section: "Intelligence" },
  { label: "Settings", icon: Settings, to: "/settings", section: "System" },
  {
    label: "Audit Logs",
    icon: ShieldCheck,
    to: "/admin/audit-logs",
    section: "System",
    roles: ["admin"],
  },
];

export function filterNavItemsByRole(
  items: NavItem[],
  role?: UserRole
): NavItem[] {
  return items.filter(
    (item) => !item.roles || (role !== undefined && item.roles.includes(role))
  );
}
