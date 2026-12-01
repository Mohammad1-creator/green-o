import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { PageHeader } from "@/components/page-header";
import { PageSkeleton } from "@/components/page-skeleton";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RoleForm } from "@/features/permissions/components/role-form";
import { listAllUserPermissions } from "@/features/permissions/queries";
import { listDepartments, listManagedUsers } from "@/features/users/queries";
import { requirePermission } from "@/lib/auth/dal";
import {
  type AppPermission,
  PERMISSION_INFO,
  permissionsForRole,
} from "@/lib/auth/permissions";
import { type AppRole, ROLE_LABELS } from "@/lib/auth/roles";

export const metadata: Metadata = {
  title: "الصلاحيات",
};

/** What each role may do, in the order they appear in the role list. */
const ROLE_SUMMARY: Record<AppRole, string> = {
  developer:
    "كل صلاحيات المدير العام، ومعها ما يخص مدير الصيانة وحده: إسناد الإصلاح ورفض البلاغات.",
  general_manager:
    "كل الأقسام: المستخدمون والأدوار، والمهام، والصيانة، والإنتاج، والتقارير، والنقاط، وسجل التدقيق، والإعدادات.",
  maintenance_manager:
    "قسمه فقط: موظفوه وفرقه ومهامه، والآلات والصيانة الوقائية، وإسناد إصلاح الأعطال.",
  production_manager:
    "قسمه فقط: موظفوه وفرقه ومهامه، والمنتجات وأوامر الإنتاج وتسجيل الكميات.",
  hse_manager:
    "قسمه (الصحة والسلامة المهنية): موظفوه ومشرفوه وفرقه ومهامه، وأنواع المخالفات، وتسجيل المخالفات على أي موظف، والبت في الاعتراضات.",
  hse_supervisor:
    "تطبيق الجوال: تسجيل مخالفات السلامة على أي موظف ومتابعة ما سجّله، إضافة إلى ما يفعله الموظف.",
  employee:
    "تطبيق الجوال فقط: ما أُسند إليه من مهام ومراحل، والإبلاغ عن الأعطال.",
};

export default function PermissionsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Permissions />
    </Suspense>
  );
}

async function Permissions() {
  const viewer = await requirePermission("roles");
  const isDeveloper = viewer.role === "developer";
  const [users, departments, granted] = await Promise.all([
    listManagedUsers(viewer),
    listDepartments({ activeOnly: true }),
    isDeveloper ? listAllUserPermissions() : Promise.resolve(null),
  ]);

  return (
    <>
      <PageHeader
        title="الصلاحيات"
        description={
          isDeveloper
            ? "الدور يحدد القسم وأقصى ما يمكن منحه، وأنت تمنح كل صلاحية أو تسحبها لكل مستخدم على حدة. الحساب الجديد يبدأ بلا صلاحيات. يسري كل تغيير فوراً ويُسجَّل في سجل التدقيق."
            : "غيّر دور المستخدم أو قسمه. الصلاحيات نفسها يمنحها المبرمج لكل مستخدم على حدة. يسري التغيير فوراً ويُسجَّل في سجل التدقيق."
        }
      />
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>أقصى ما يمكن منحه لكل دور</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[auto_1fr]">
              {(Object.keys(ROLE_SUMMARY) as AppRole[]).map((role) => (
                <div key={role} className="contents">
                  <dt className="font-semibold">{ROLE_LABELS[role]}</dt>
                  <dd className="text-muted-foreground">
                    {ROLE_SUMMARY[role]}
                    {role === "developer" || role === "employee" ? null : (
                      <span className="block text-xs">
                        الصلاحيات:{" "}
                        {permissionsForRole(role)
                          .map((p) => PERMISSION_INFO[p].label)
                          .join("، ")}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Table aria-label="أدوار المستخدمين">
          <TableHeader>
            <TableRow>
              <TableHead>المستخدم</TableHead>
              <TableHead>رقم الموظف</TableHead>
              <TableHead>الدور الحالي</TableHead>
              <TableHead>تغيير الدور</TableHead>
              {isDeveloper ? <TableHead>الصلاحيات</TableHead> : null}
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">
                  {user.full_name}
                  {user.is_active ? null : (
                    <Badge variant="outline" className="ms-2">
                      موقوف
                    </Badge>
                  )}
                </TableCell>
                <TableCell dir="ltr" className="text-end tabular-nums">
                  {user.details?.employee_no}
                </TableCell>
                <TableCell>
                  {ROLE_LABELS[user.role]}
                  {user.department ? (
                    <span className="text-muted-foreground">
                      {" "}
                      · {user.department.name}
                    </span>
                  ) : null}
                </TableCell>
                <TableCell>
                  {user.id === viewer.id ? (
                    <span className="text-sm text-muted-foreground">أنت</span>
                  ) : user.role === "developer" && !isDeveloper ? (
                    <span className="text-sm text-muted-foreground">—</span>
                  ) : (
                    <RoleForm
                      userId={user.id}
                      userName={user.full_name}
                      role={user.role}
                      departmentId={user.department_id}
                      departments={departments}
                      allowDeveloper={isDeveloper}
                    />
                  )}
                </TableCell>
                {granted ? (
                  <TableCell>
                    <PermissionCell
                      userId={user.id}
                      role={user.role}
                      isSelf={user.id === viewer.id}
                      granted={granted.get(user.id) ?? []}
                    />
                  </TableCell>
                ) : null}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

function PermissionCell({
  userId,
  role,
  isSelf,
  granted,
}: {
  userId: string;
  role: AppRole;
  isSelf: boolean;
  granted: AppPermission[];
}) {
  if (role === "developer" || isSelf) {
    return <span className="text-sm text-muted-foreground">كل الصلاحيات</span>;
  }
  const allowed = permissionsForRole(role);
  if (allowed.length === 0) {
    return <span className="text-sm text-muted-foreground">لا يحتاج</span>;
  }
  const count = granted.filter((p) => allowed.includes(p)).length;
  return (
    <div className="flex items-center gap-2">
      <Badge variant={count === 0 ? "outline" : "secondary"}>
        {count === 0 ? "بلا صلاحيات" : `${count} من ${allowed.length}`}
      </Badge>
      <Link
        href={`/admin/permissions/${userId}`}
        className={buttonVariants({ variant: "outline", size: "sm" })}
      >
        تعديل
      </Link>
    </div>
  );
}
