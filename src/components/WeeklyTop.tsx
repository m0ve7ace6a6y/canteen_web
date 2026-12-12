"use client";

import Link from "next/link";
import { useMemo } from "react";
import { getCanteen, getDish, getStall, ratingStats } from "@/lib/data";
import { localized, useAllReviews, useLang, useNow, useT } from "@/lib/store";

const WEEK = 7 * 24 * 60 * 60 * 1000;

/** Top 5 dishes by rating from the last 7 days of reviews. */
export function WeeklyTop() {
  const t = useT();
  const lang = useLang();
  const now = useNow();
  const reviews = useAllReviews();

  const weekly = useMemo(() => {
    if (!now || reviews.length === 0) return [];
    const inWindow = (end: number) =>
      reviews.filter((r) => {
        const ts = Date.parse(r.createdAt);
        return ts > end - WEEK && ts <= end;
      });
    let recent = inWindow(now.getTime());
    // Quiet week (e.g. semester break): use the latest 7 days that have reviews.
    if (recent.length < 5) recent = inWindow(Math.max(...reviews.map((r) => Date.parse(r.createdAt))));
    const byDish = new Map<string, typeof recent>();
    for (const r of recent) byDish.set(r.dishId, [...(byDish.get(r.dishId) ?? []), r]);
    return [...byDish.entries()]
      .flatMap(([id, list]) => {
        const dish = getDish(id);
        return dish ? [{ dish, stats: ratingStats(list) }] : [];
      })
      .filter((x) => x.stats.average >= 3)
      .sort((a, b) => b.stats.average - a.stats.average || b.stats.count - a.stats.count)
      .slice(0, 5);
  }, [now, reviews]);

  if (weekly.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold tracking-tight sm:text-2xl">🔥 {t("home.weekly")}</h2>
      <ol className="space-y-2">
        {weekly.map(({ dish, stats }, i) => (
          <li key={dish.id}>
            <Link
              href={`/dishes/${dish.id}`}
              className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-stone-200/70 transition hover:shadow-md"
            >
              <span className="w-5 text-center text-lg font-extrabold text-stone-400">{i + 1}</span>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-2xl">{dish.emoji}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{localized(lang, dish.name, dish.nameI18n)}</p>
                <p className="truncate text-sm text-stone-500">
                  {getStall(dish.stallId)?.name} · {getCanteen(dish.canteenId)?.name}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1 text-sm">
                <span className="text-amber-400">★</span>
                <b>{stats.average.toFixed(1)}</b>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
