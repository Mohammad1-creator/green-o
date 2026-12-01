import { type AppPermission, can } from "@/lib/auth/permissions";
import {
  type AppRole,
  MAINTENANCE_ROLES,
  MANAGER_ROLES,
  PRODUCTION_ROLES,
  SAFETY_ROLES,
  TOP_ROLES,
} from "@/lib/auth/roles";

export type NavIcon =
  | "home"
  | "tasks"
  | "approvals"
  | "faults"
  | "machines"
  | "preventive"
  | "orders"
  | "products"
  | "production-settings"
  | "violations"
  | "violation-types"
  | "reports"
  | "points"
  | "users"
  | "permissions"
  | "teams"
  | "departments"
  | "audit"
  | "settings";

export type NavItem = {
  href: string;
  label: string;
  icon: NavIcon;
  roles: readonly AppRole[];
  /** Also needs this permission (the developer holds all). */
  permission?: AppPermission;
};

const GM = TOP_ROLES;
const MAINTENANCE = MAINTENANCE_ROLES;
const PRODUCTION = PRODUCTION_ROLES;

/** Admin sidebar, in display order. Each item lists the roles that see it. */
export const ADMIN_NAV: readonly NavItem[] = [
  { href: "/admin", label: "الرئيسية", icon: "home", roles: MANAGER_ROLES },
  {
    href: "/admin/tasks",
    label: "المهام",
    icon: "tasks",
    roles: MANAGER_ROLES,
    permission: "tasks",
  },
  {
    href: "/admin/teams",
    label: "الفرق",
    icon: "teams",
    roles: MANAGER_ROLES,
    permission: "teams",
  },
  {
    href: "/admin/maintenance/faults",
    label: "بلاغات الأعطال",
    icon: "faults",
    roles: MANAGER_ROLES,
  },
  {
    href: "/admin/maintenance/machines",
    label: "الآلات",
    icon: "machines",
    roles: MAINTENANCE,
    permission: "maintenance",
  },
  {
    href: "/admin/maintenance/preventive",
    label: "الصيانة الوقائية",
    icon: "preventive",
    roles: MAINTENANCE,
    permission: "maintenance",
  },
  {
    href: "/admin/production/orders",
    label: "أوامر الإنتاج",
    icon: "orders",
    roles: PRODUCTION,
    permission: "production",
  },
  {
    href: "/admin/production/products",
    label: "المنتجات",
    icon: "products",
    roles: MANAGER_ROLES,
  },
  {
    href: "/admin/production/settings",
    label: "إعدادات الإنتاج",
    icon: "production-settings",
    roles: PRODUCTION,
    permission: "production",
  },
  {
    href: "/admin/safety/violations",
    label: "مخالفات السلامة",
    icon: "violations",
    roles: MANAGER_ROLES,
  },
  {
    href: "/admin/safety/types",
    label: "أنواع المخالفات",
    icon: "violation-types",
    roles: SAFETY_ROLES,
    permission: "safety",
  },
  {
    href: "/admin/reports",
    label: "التقارير",
    icon: "reports",
    roles: MANAGER_ROLES,
    permission: "reports",
  },
  {
    href: "/admin/points",
    label: "النقاط",
    icon: "points",
    roles: MANAGER_ROLES,
    permission: "reports",
  },
  {
    href: "/admin/users",
    label: "المستخدمون",
    icon: "users",
    roles: MANAGER_ROLES,
    permission: "users",
  },
  {
    href: "/admin/permissions",
    label: "الصلاحيات",
    icon: "permissions",
    roles: GM,
    permission: "roles",
  },
  {
    href: "/admin/departments",
    label: "الأقسام",
    icon: "departments",
    roles: GM,
    permission: "departments",
  },
  {
    href: "/admin/audit",
    label: "سجل التدقيق",
    icon: "audit",
    roles: GM,
    permission: "audit",
  },
  {
    href: "/admin/settings",
    label: "الإعدادات",
    icon: "settings",
    roles: GM,
    permission: "settings",
  },
];

export function navItemsFor(user: {
  role: AppRole;
  permissions: readonly AppPermission[];
}): NavItem[] {
  return ADMIN_NAV.filter(
    (item) =>
      item.roles.includes(user.role) &&
      (!item.permission || can(user, item.permission)),
  );
}
