"use client";

import { formatHours, malaysiaNow } from "@/lib/hours";
import { useNow, useT } from "@/lib/store";
import type { WeeklyHours } from "@/lib/types";

const ORDER = [1, 2, 3, 4, 5, 6, 0]; // Monday first

export function HoursTable({ hours }: { hours: WeeklyHours }) {
  const now = useNow();
  const t = useT();
  const today = now ? malaysiaNow(now).day : -1;
  return (
    <table className="w-full text-sm">
      <tbody>
        {ORDER.map((d) => (
          <tr key={d} className={d === today ? "font-semibold text-stone-900" : "text-stone-600"}>
            <td className="py-1 pr-4">
              {t(`day.${d}` as "day.0")}
              {d === today && <span className="ml-1.5 rounded bg-orange-100 px-1.5 text-[10px] uppercase text-orange-700">{t("day.today")}</span>}
            </td>
            <td className={`py-1 text-right ${hours[d] ? "" : "text-stone-400"}`}>{hours[d] ? formatHours(hours[d]) : t("hours.closed")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
