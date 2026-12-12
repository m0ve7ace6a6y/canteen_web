"use client";

import { useState } from "react";
import { stallsOf } from "@/lib/data";
import { weekSummary } from "@/lib/hours";
import { formatDateIn, localized, useLang, useT } from "@/lib/store";
import type { Stall } from "@/lib/types";
import { StallBadge } from "./OpenBadge";

function dayRange(days: number[], t: ReturnType<typeof useT>) {
  const name = (d: number) => t(`dayShort.${d}` as "dayShort.0");
  return days.length === 1 ? name(days[0]) : `${name(days[0])}–${name(days.at(-1)!)}`;
}

/** Weekly hours, off day and break closure for one stall. */
export function StallHoursDetail({ stall }: { stall: Stall }) {
  const t = useT();
  const lang = useLang();
  const groups = weekSummary(stall.hours);
  const offDays = groups.filter((g) => !g.text).flatMap((g) => g.days);
  return (
    <div className="space-y-0.5 text-xs text-stone-600">
      {groups
        .filter((g) => g.text)
        .map((g) => (
          <p key={g.days.join()}>
            {groups.filter((x) => x.text).length > 1 && <span className="font-medium text-stone-700">{dayRange(g.days, t)}: </span>}
            {g.text}
          </p>
        ))}
      {stall.hoursNote && <p>{stall.hoursNote}</p>}
      {offDays.length > 0 && (
        <p className="text-rose-700">{t("stall.offDay", { day: offDays.map((d) => t(`day.${d}` as "day.0")).join(", ") })}</p>
      )}
      <p className="text-stone-500">
        🧧 {t("stall.break")}:{" "}
        {stall.breakNote
          ? stall.breakNote
          : stall.closures?.length
            ? stall.closures
                .map((c) =>
                  c.from === c.to
                    ? t("stall.breakClosed", { from: formatDateIn(lang, c.from), to: formatDateIn(lang, c.to) }).replace(/ – .*$/, "")
                    : t("stall.breakClosed", { from: formatDateIn(lang, c.from), to: formatDateIn(lang, c.to) }),
                )
                .join("; ")
            : t("stall.noClosure")}
      </p>
    </div>
  );
}

/** Canteen page panel listing every stall with its hours. Collapsible on phones. */
export function StallHoursPanel({ canteenId }: { canteenId: string }) {
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const list = stallsOf(canteenId);
  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-stone-200/70">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between p-4 text-left font-semibold lg:pointer-events-none"
      >
        🕒 {t("canteen.stallsHours")}
        <span className={`text-stone-400 transition lg:hidden ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      <ul className={`${open ? "block" : "hidden"} divide-y divide-stone-100 px-4 pb-2 lg:block`}>
        {list.map((s) => (
          <li key={s.id} className="py-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className={`text-sm font-semibold ${s.comingSoon ? "text-stone-400" : ""}`}>
                  {s.comingSoon ? t("open.comingSoon") : s.name}
                </p>
                <p className="text-xs text-stone-500">
                  {t("stall.lot", { lot: s.lot })}
                  {s.cuisine && ` · ${localized(lang, s.cuisine, s.cuisineI18n)}`}
                </p>
              </div>
              {!s.comingSoon && <StallBadge stall={s} />}
            </div>
            {!s.comingSoon && (
              <div className="mt-1.5">
                <StallHoursDetail stall={s} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
