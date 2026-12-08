"use client";

import { openStatus } from "@/lib/hours";
import { useNow, useT } from "@/lib/store";
import type { Canteen } from "@/lib/types";

export function OpenBadge({ canteen, detailed = false }: { canteen: Canteen; detailed?: boolean }) {
  const now = useNow();
  const t = useT();
  if (!now) return <span className="inline-block h-5 w-16 rounded-full bg-stone-100" />;
  const s = openStatus(canteen, now);
  if (s.open) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold ${s.closingSoon ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${s.closingSoon ? "bg-amber-500" : "bg-emerald-500"}`} />
        {s.closingSoon ? t("open.closingSoon") : t("open.now")}
        {detailed && <span className="font-normal">· {t("open.until", { t: s.closesAt })}</span>}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-600">
      <span className="h-1.5 w-1.5 rounded-full bg-stone-400" />
      {t("open.closed")}
      {detailed && s.opensAt && (
        <span className="font-normal">
          ·{" "}
          {s.opensDay === "today"
            ? t("open.opensToday", { t: s.opensAt })
            : s.opensDay === "tomorrow"
              ? t("open.opensTomorrow", { t: s.opensAt })
              : t("open.opensDay", { day: t(`day.${s.opensDayIndex}` as "day.0"), t: s.opensAt })}
        </span>
      )}
    </span>
  );
}
