import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { navItemsFor } from "@/components/admin/nav-items";
import { BrandBackdrop } from "@/components/brand-backdrop";
import { PageSkeleton } from "@/components/page-skeleton";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ratio } from "@/features/reports/definitions";
import { KpiRow } from "@/features/reports/components/report-parts";
import {
  getMaintenanceSummary,
  getProductionSummary,
  getTaskSummary,
} from "@/features/reports/summaries";
import { type CurrentUser, requireManager } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { formatNumber, formatPercent } from "@/lib/format";
import { MAINTENANCE_ROLES, PRODUCTION_ROLES } from "@/lib/auth/roles";
import { getFactorySettings } from "@/lib/settings";
import { addDays, zonedToday } from "@/lib/zoned-time";

export const metadata: Metadata = {
  title: "الرئيسية",
};

export default function AdminHomePage() {
  return (
    <Suspense fallback={<PageSkeleton rows={3} />}>
      <AdminHome />
    </Suspense>
  );
}

/** The week at a glance, by role; the reports page has the detail. */
async function WeekAtAGlance({ user }: { user: CurrentUser }) {
  const settings = await getFactorySettings();
  const today = zonedToday(settings.timeZone);
  const period = { from: addDays(today, -6), to: today };
  const [tasks, maintenance, production] = await Promise.all([
    getTaskSummary(period, null),
    MAINTENANCE_ROLES.includes(user.role)
      ? getMaintenanceSummary(period)
      : Promise.resolve(null),
    PRODUCTION_ROLES.includes(user.role)
      ? getProductionSummary(period)
      : Promise.resolve(null),
  ]);
  const onTime = ratio(tasks?.completed_on_time ?? 0, tasks?.completed ?? 0);

  const tiles = [
    {
      label: "مهام متأخرة الآن",
      value: formatNumber(tasks?.overdue ?? 0),
      hint: `بانتظار الاعتماد ${formatNumber(tasks?.pending_approval ?? 0)}`,
    },
    {
      label: "أُنجزت في موعدها",
      value: onTime === null ? "—" : formatPercent(onTime),
      hint: `من ${formatNumber(tasks?.completed ?? 0)} مكتملة هذا الأسبوع`,
    },
  ];
  if (maintenance) {
    tiles.push({
      label: "بلاغات أعطال مفتوحة",
      value: formatNumber(maintenance.summary?.open_now ?? 0),
      hint: `جديدة هذا الأسبوع ${formatNumber(maintenance.summary?.reported ?? 0)}`,
    });
  }
  if (production) {
    tiles.push({
      label: "أوامر إنتاج جارية",
      value: formatNumber(production.orders_running),
      hint: `متأخرة عن التسليم ${formatNumber(production.orders_late)}`,
    });
  }

  return (
    <section aria-labelledby="week-heading" className="mb-8 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="week-heading" className="font-semibold text-white drop-shadow">
          آخر 7 أيام
        </h2>
        <Link
          href="/admin/reports"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          كل التقارير
        </Link>
      </div>
      <KpiRow label="مؤشرات آخر 7 أيام" tiles={tiles} />
    </section>
  );
}

async function AdminHome() {
  const user = await requireManager();
  const shortcuts = navItemsFor(user).filter((item) => item.href !== "/admin");

  return (
    <div>
      <BrandBackdrop />
      <div className="mb-6 space-y-1 text-white drop-shadow">
        <h1 className="text-2xl font-bold">مرحباً {user.fullName}</h1>
        <p className="text-sm text-white/85">اختر ما تريد العمل عليه.</p>
      </div>
      {can(user, "reports") ? <WeekAtAGlance user={user} /> : null}
      {user.role !== "developer" && user.permissions.length === 0 ? (
        <p className="mb-6 rounded-xl bg-card p-6 text-center text-muted-foreground shadow-sm">
          لم تُمنح أي صلاحيات بعد. اطلب من المبرمج أن يمنحك ما تحتاجه.
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shortcuts.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl focus-visible:outline-2"
          >
            <Card className="h-full transition-colors hover:bg-muted">
              <CardHeader>
                <CardTitle>{item.label}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
