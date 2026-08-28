import {
  LayoutDashboard,
  Building2,
  ShieldAlert,
  Bell,
  ClipboardCheck,
  Database,
  Container,
  Gauge,
  Receipt,
  FileCheck2,
  Users,
  Map,
  FileText,
  History,
  Settings,
  GitCompareArrows,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/mock-data";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  group: string;
  roles: Role[] | "all";
}

const ALL: "all" = "all";

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard, group: "Operations", roles: ALL },
  { label: "Companies", to: "/companies", icon: Building2, group: "Operations", roles: ALL },
  {
    label: "Risk Intelligence",
    to: "/risk",
    icon: ShieldAlert,
    group: "Operations",
    roles: ["Super Administrator", "Compliance Officer", "Tax Officer", "Investigation Officer", "Audit Officer", "Senior Management"],
  },
  {
    label: "Alerts",
    to: "/alerts",
    icon: Bell,
    group: "Operations",
    roles: ["Super Administrator", "System Administrator", "Compliance Officer", "Tax Officer", "Investigation Officer", "Audit Officer"],
  },
  {
    label: "Investigations",
    to: "/investigations",
    icon: ClipboardCheck,
    group: "Operations",
    roles: ["Super Administrator", "Compliance Officer", "Investigation Officer", "Audit Officer"],
  },

  { label: "Data Sources", to: "/data-sources", icon: Database, group: "Data", roles: ["Super Administrator", "System Administrator", "Data Officer", "Audit Officer"] },
  { label: "Imports", to: "/imports", icon: Container, group: "Data", roles: ["Super Administrator", "System Administrator", "Data Officer", "Compliance Officer", "Tax Officer"] },
  { label: "Entity Resolution", to: "/entity-resolution", icon: GitCompareArrows, group: "Data", roles: ["Super Administrator", "System Administrator", "Data Officer"] },

  { label: "Utilities", to: "/utilities", icon: Gauge, group: "Intelligence", roles: ["Super Administrator", "Compliance Officer", "Investigation Officer", "Data Officer", "Senior Management"] },
  { label: "Tax Intelligence", to: "/tax", icon: Receipt, group: "Intelligence", roles: ["Super Administrator", "Tax Officer", "Compliance Officer", "Audit Officer", "Senior Management"] },
  { label: "Licenses & Permits", to: "/licenses", icon: FileCheck2, group: "Intelligence", roles: ["Super Administrator", "Compliance Officer", "Investigation Officer", "Audit Officer"] },
  { label: "Employment", to: "/employment", icon: Users, group: "Intelligence", roles: ["Super Administrator", "Compliance Officer", "Tax Officer", "Investigation Officer"] },
  { label: "Geospatial Intelligence", to: "/geospatial", icon: Map, group: "Intelligence", roles: ALL },

  { label: "Reports", to: "/reports", icon: FileText, group: "Governance", roles: ALL },
  { label: "Audit Trail", to: "/audit", icon: History, group: "Governance", roles: ["Super Administrator", "System Administrator", "Audit Officer", "Compliance Officer"] },
  { label: "System Administration", to: "/administration", icon: Settings, group: "Governance", roles: ["Super Administrator", "System Administrator"] },
];

export const NAV_GROUPS = ["Operations", "Data", "Intelligence", "Governance"];

export function moduleNameFor(pathname: string): string {
  const match = [...NAV_ITEMS]
    .filter((i) => i.to !== "/")
    .find((i) => pathname === i.to || pathname.startsWith(i.to + "/"));
  return match?.label ?? "Dashboard";
}

export function canAccess(item: NavItem, role: Role) {
  return item.roles === "all" || item.roles.includes(role);
}
