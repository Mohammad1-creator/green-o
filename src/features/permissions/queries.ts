import "server-only";

import type { AppPermission } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";

/** One person's granted permissions (the developer reads anyone's). */
export async function getUserPermissions(
  userId: string,
): Promise<AppPermission[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("user_permissions")
    .select("permission")
    .eq("user_id", userId);
  if (error) throw error;
  return data.map((row) => row.permission);
}

/** Everyone's granted permissions, by user id. Developer only (RLS). */
export async function listAllUserPermissions(): Promise<
  Map<string, AppPermission[]>
> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("user_permissions")
    .select("user_id, permission");
  if (error) throw error;
  const byUser = new Map<string, AppPermission[]>();
  for (const row of data) {
    byUser.set(row.user_id, [
      ...(byUser.get(row.user_id) ?? []),
      row.permission,
    ]);
  }
  return byUser;
}
