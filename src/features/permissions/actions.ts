"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { type ActionState, formFields } from "@/lib/action-state";
import { getCurrentUser } from "@/lib/auth/dal";
import {
  APP_PERMISSIONS,
  type AppPermission,
  can,
  permissionsForRole,
} from "@/lib/auth/permissions";
import { APP_ROLES, isTopRole } from "@/lib/auth/roles";
import { toUserMessage } from "@/lib/errors";
import { optionalUuid } from "@/lib/form-schemas";
import { createClient } from "@/lib/supabase/server";

const schema = z.object({
  userId: z.uuid(),
  role: z.enum(APP_ROLES, "اختر الدور"),
  departmentId: optionalUuid,
});

/** Changes one person's role. The database checks who may do it. */
export async function setUserRoleAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const viewer = await getCurrentUser();
  if (!viewer) {
    return { ok: false, message: "انتهت الجلسة. سجّل الدخول مرة أخرى." };
  }
  if (!can(viewer, "roles")) {
    return { ok: false, message: "تغيير الأدوار يحتاج صلاحية «تغيير الأدوار»" };
  }
  const parsed = schema.safeParse(formFields(formData));
  if (!parsed.success) return { ok: false, message: "طلب غير صالح" };

  const { userId, role, departmentId } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_user_role", {
    p_user_id: userId,
    p_role: role,
    p_department_id: isTopRole(role) ? undefined : (departmentId ?? undefined),
  });
  if (error) return { ok: false, message: toUserMessage(error) };
  revalidatePath("/admin/permissions");
  revalidatePath("/admin/users");
  return { ok: true, message: "حُفظ الدور" };
}

const permissionSchema = z.object({
  userId: z.uuid(),
  permission: z.enum(APP_PERMISSIONS),
  granted: z.boolean(),
});

/**
 * Grants or withdraws one permission. The developer only; the database
 * checks it again, and that the person's role allows the permission.
 */
export async function setUserPermissionAction(input: {
  userId: string;
  permission: AppPermission;
  granted: boolean;
}): Promise<ActionState> {
  const viewer = await getCurrentUser();
  if (!viewer) {
    return { ok: false, message: "انتهت الجلسة. سجّل الدخول مرة أخرى." };
  }
  if (viewer.role !== "developer") {
    return { ok: false, message: "منح الصلاحيات وسحبها للمبرمج فقط" };
  }
  const parsed = permissionSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "طلب غير صالح" };

  const { userId, permission, granted } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_user_permission", {
    p_user_id: userId,
    p_permission: permission,
    p_granted: granted,
  });
  if (error) return { ok: false, message: toUserMessage(error) };
  revalidatePath("/admin/permissions", "layout");
  return {
    ok: true,
    message: granted ? "مُنحت الصلاحية" : "سُحبت الصلاحية",
  };
}

const allSchema = z.object({ userId: z.uuid(), granted: z.boolean() });

/** Grants every permission the person's role allows, or withdraws them all. */
export async function setAllUserPermissionsAction(input: {
  userId: string;
  granted: boolean;
}): Promise<ActionState> {
  const viewer = await getCurrentUser();
  if (!viewer) {
    return { ok: false, message: "انتهت الجلسة. سجّل الدخول مرة أخرى." };
  }
  if (viewer.role !== "developer") {
    return { ok: false, message: "منح الصلاحيات وسحبها للمبرمج فقط" };
  }
  const parsed = allSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "طلب غير صالح" };

  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", parsed.data.userId)
    .maybeSingle();
  if (!profile) return { ok: false, message: "المستخدم غير موجود" };

  for (const permission of permissionsForRole(profile.role)) {
    const { error } = await supabase.rpc("set_user_permission", {
      p_user_id: parsed.data.userId,
      p_permission: permission,
      p_granted: parsed.data.granted,
    });
    if (error) return { ok: false, message: toUserMessage(error) };
  }
  revalidatePath("/admin/permissions", "layout");
  return {
    ok: true,
    message: parsed.data.granted ? "مُنحت كل الصلاحيات" : "سُحبت كل الصلاحيات",
  };
}
