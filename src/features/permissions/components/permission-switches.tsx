"use client";

import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { type AppPermission, PERMISSION_INFO } from "@/lib/auth/permissions";

import {
  setAllUserPermissionsAction,
  setUserPermissionAction,
} from "../actions";

/** One switch per permission the person's role allows; each saves at once. */
export function PermissionSwitches({
  userId,
  userName,
  allowed,
  granted,
}: {
  userId: string;
  userName: string;
  allowed: AppPermission[];
  granted: AppPermission[];
}) {
  const [pending, startTransition] = useTransition();
  const [current, setCurrent] = useOptimistic(
    granted,
    (_state, next: AppPermission[]) => next,
  );

  function toggle(permission: AppPermission, on: boolean) {
    startTransition(async () => {
      setCurrent(
        on
          ? [...current, permission]
          : current.filter((item) => item !== permission),
      );
      const result = await setUserPermissionAction({
        userId,
        permission,
        granted: on,
      });
      if (!result?.ok) toast.error(result?.message ?? "تعذّر الحفظ");
    });
  }

  function setAll(on: boolean) {
    if (
      !on &&
      !window.confirm(`سحب كل الصلاحيات من «${userName}»؟ سيُمنع فوراً.`)
    ) {
      return;
    }
    startTransition(async () => {
      setCurrent(on ? allowed : []);
      const result = await setAllUserPermissionsAction({ userId, granted: on });
      if (result?.ok) toast.success(result.message);
      else toast.error(result?.message ?? "تعذّر الحفظ");
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={pending || current.length === allowed.length}
          onClick={() => setAll(true)}
        >
          منح الكل
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={pending || current.length === 0}
          onClick={() => setAll(false)}
        >
          سحب الكل
        </Button>
      </div>
      <ul className="divide-y rounded-xl border bg-card">
        {allowed.map((permission) => {
          const info = PERMISSION_INFO[permission];
          const id = `permission-${permission}`;
          return (
            <li key={permission} className="flex items-center gap-4 p-4">
              <label htmlFor={id} className="flex-1 cursor-pointer space-y-1">
                <span className="block font-medium">{info.label}</span>
                <span className="block text-sm text-muted-foreground">
                  {info.description}
                </span>
              </label>
              <Switch
                id={id}
                checked={current.includes(permission)}
                disabled={pending}
                onCheckedChange={(on) => toggle(permission, on)}
                aria-label={`${info.label} لـ ${userName}`}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
