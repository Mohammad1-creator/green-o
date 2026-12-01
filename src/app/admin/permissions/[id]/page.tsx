import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { z } from "zod";

import { PageHeader } from "@/components/page-header";
import { PageSkeleton } from "@/components/page-skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { PermissionSwitches } from "@/features/permissions/components/permission-switches";
import { getUserPermissions } from "@/features/permissions/queries";
import { getUserForEdit } from "@/features/users/queries";
import { requireUser } from "@/lib/auth/dal";
import { permissionsForRole } from "@/lib/auth/permissions";
import { ROLE_LABELS, homePathFor } from "@/lib/auth/roles";

export const metadata: Metadata = {
  title: "صلاحيات المستخدم",
};

export default function UserPermissionsPage({
  params,
}: PageProps<"/admin/permissions/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <UserPermissions params={params} />
    </Suspense>
  );
}

async function UserPermissions({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const viewer = await requireUser();
  if (viewer.role !== "developer") redirect(homePathFor(viewer.role));

  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const user = await getUserForEdit(id);
  if (!user) notFound();

  const back = (
    <Link
      href="/admin/permissions"
      className={buttonVariants({ variant: "outline" })}
    >
      رجوع
    </Link>
  );
  const title = `صلاحيات ${user.full_name}`;
  const description = [ROLE_LABELS[user.role], user.department?.name]
    .filter(Boolean)
    .join(" · ");

  if (user.role === "developer" || user.id === viewer.id) {
    return (
      <>
        <PageHeader title={title} description={description} actions={back} />
        <Alert>
          <AlertDescription>
            المبرمج يملك كل الصلاحيات دائماً، ولا يمكن سحبها منه.
          </AlertDescription>
        </Alert>
      </>
    );
  }

  const allowed = permissionsForRole(user.role);
  const granted = await getUserPermissions(user.id);

  return (
    <>
      <PageHeader
        title={title}
        description={`${description}. كل تغيير يسري فوراً ويُسجَّل في سجل التدقيق.`}
        actions={back}
      />
      {allowed.length === 0 ? (
        <Alert>
          <AlertDescription>
            دور «{ROLE_LABELS[user.role]}» لا يحتاج صلاحيات إضافية: يرى ما أُسند
            إليه في تطبيق الجوال ويبلّغ عن الأعطال. لمنحه صلاحيات غيّر دوره
            أولاً.
          </AlertDescription>
        </Alert>
      ) : (
        <div className="max-w-2xl">
          <PermissionSwitches
            userId={user.id}
            userName={user.full_name}
            allowed={allowed}
            granted={granted.filter((p) => allowed.includes(p))}
          />
          <p className="mt-3 text-sm text-muted-foreground">
            تظهر هنا الصلاحيات التي يسمح بها دوره فقط. لصلاحيات أخرى غيّر دوره
            من صفحة الصلاحيات.
          </p>
        </div>
      )}
    </>
  );
}
