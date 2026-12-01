// Per-user permissions. The role sets the scope and the most a person may
// hold; the developer grants or withdraws each permission. The database
// enforces the same rules (supabase/migrations/20261201090000_user_permissions.sql);
// keep the two lists in step.

import type { AppRole } from "./roles";

export const APP_PERMISSIONS = [
  "users",
  "roles",
  "departments",
  "settings",
  "teams",
  "tasks",
  "maintenance",
  "repairs",
  "production",
  "safety",
  "record_violations",
  "reports",
  "audit",
] as const;

export type AppPermission = (typeof APP_PERMISSIONS)[number];

const MANAGERS: readonly AppRole[] = [
  "developer",
  "general_manager",
  "maintenance_manager",
  "production_manager",
  "hse_manager",
];
const TOP: readonly AppRole[] = ["developer", "general_manager"];

export const PERMISSION_INFO: Record<
  AppPermission,
  { label: string; description: string; roles: readonly AppRole[] }
> = {
  users: {
    label: "المستخدمون",
    description:
      "إنشاء الحسابات وتعديلها وإيقافها وإعادة كلمات المرور، ضمن نطاقه.",
    roles: MANAGERS,
  },
  roles: {
    label: "تغيير الأدوار",
    description: "تغيير دور أي مستخدم ونقله بين الأقسام.",
    roles: TOP,
  },
  departments: {
    label: "الأقسام",
    description: "إضافة الأقسام وتعديلها وإيقافها.",
    roles: TOP,
  },
  settings: {
    label: "الإعدادات",
    description: "اسم المصنع والمنطقة الزمنية.",
    roles: TOP,
  },
  teams: {
    label: "الفرق",
    description: "إنشاء الفرق وإدارة أعضائها.",
    roles: MANAGERS,
  },
  tasks: {
    label: "المهام",
    description:
      "رؤية مهام قسمه وإنشاؤها وإسنادها واعتمادها وإعادتها وإلغاؤها، والنقاط.",
    roles: MANAGERS,
  },
  maintenance: {
    label: "الآلات والصيانة الوقائية",
    description: "سجل الآلات وخطط الصيانة الدورية.",
    roles: ["developer", "general_manager", "maintenance_manager"],
  },
  repairs: {
    label: "إسناد الإصلاح",
    description: "إسناد إصلاح الأعطال ورفض البلاغات.",
    roles: ["developer", "maintenance_manager"],
  },
  production: {
    label: "الإنتاج",
    description: "المنتجات والمواصفات والمراحل وأوامر الإنتاج والكميات.",
    roles: ["developer", "general_manager", "production_manager"],
  },
  safety: {
    label: "إدارة السلامة",
    description: "أنواع المخالفات، والبت في الاعتراضات، وإلغاء المخالفات.",
    roles: ["developer", "general_manager", "hse_manager"],
  },
  record_violations: {
    label: "تسجيل المخالفات",
    description: "تسجيل مخالفات السلامة على الموظفين.",
    roles: ["developer", "general_manager", "hse_manager", "hse_supervisor"],
  },
  reports: {
    label: "التقارير",
    description: "التقارير ولوحات المؤشرات والتصدير والطباعة.",
    roles: MANAGERS,
  },
  audit: {
    label: "سجل التدقيق",
    description: "سجل التدقيق وحالة النسخ الاحتياطي.",
    roles: TOP,
  },
};

export function isAppPermission(value: unknown): value is AppPermission {
  return APP_PERMISSIONS.some((permission) => permission === value);
}

/** The permissions a role may hold, in display order. */
export function permissionsForRole(role: AppRole): AppPermission[] {
  return APP_PERMISSIONS.filter((p) => PERMISSION_INFO[p].roles.includes(role));
}

/**
 * Does this user hold the permission? The developer holds all of them; for
 * anyone else it must be granted and allowed by their role.
 */
export function can(
  user: { role: AppRole; permissions: readonly AppPermission[] },
  permission: AppPermission,
): boolean {
  if (user.role === "developer") return true;
  return (
    PERMISSION_INFO[permission].roles.includes(user.role) &&
    user.permissions.includes(permission)
  );
}
