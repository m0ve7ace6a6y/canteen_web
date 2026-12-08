"use client";

import Link from "next/link";
import { useMemo } from "react";
import { dishes, getCanteen, getDish, getStall, ratingStats } from "@/lib/data";
import type { Key } from "@/lib/i18n";
import {
  NO_RATING,
  formatDateIn,
  localized,
  useActivePromotions,
  useAllReviews,
  useLang,
  useNow,
  useRatings,
  useT,
} from "@/lib/store";
import type { Dish } from "@/lib/types";
import { DishCard } from "./DishCard";
import { Stars } from "./Stars";

const WEEK = 7 * 24 * 60 * 60 * 1000;

function SectionHeader({ title, subtitle, href }: { title: string; subtitle?: string; href?: string }) {
  const t = useT();
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
        {subtitle && <p className="text-sm text-stone-500">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="shrink-0 text-sm font-semibold text-orange-600 hover:underline">
          {t("home.seeAll")}
        </Link>
      )}
    </div>
  );
}

function Grid({ items }: { items: Dish[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((d) => (
        <DishCard key={d.id} dish={d} />
      ))}
    </div>
  );
}

const KIND_STYLE: Record<string, string> = {
  discount: "from-rose-500 to-orange-500",
  special: "from-violet-500 to-fuchsia-500",
  combo: "from-emerald-500 to-teal-500",
};

export function HomeSections() {
  const t = useT();
  const lang = useLang();
  const now = useNow();
  const ratings = useRatings();
  const reviews = useAllReviews();
  const offers = useActivePromotions();

  // Top this week: rating score from reviews in the last 7 days. If the week is
  // quiet (e.g. semester break), use the latest 7 days that have reviews.
  const weekly = useMemo(() => {
    if (!now || reviews.length === 0) return [];
    const newest = Math.max(...reviews.map((r) => Date.parse(r.createdAt)));
    let end = now.getTime();
    const inWindow = (e: number) => reviews.filter((r) => {
      const ts = Date.parse(r.createdAt);
      return ts > e - WEEK && ts <= e;
    });
    let recent = inWindow(end);
    if (recent.length < 5) {
      end = newest;
      recent = inWindow(end);
    }
    const byDish = new Map<string, typeof recent>();
    for (const r of recent) byDish.set(r.dishId, [...(byDish.get(r.dishId) ?? []), r]);
    return [...byDish.entries()]
      .map(([id, list]) => ({ dish: getDish(id)!, stats: ratingStats(list) }))
      .filter((x) => x.dish)
      .sort((a, b) => b.stats.score - a.stats.score || b.stats.count - a.stats.count)
      .slice(0, 5);
  }, [now, reviews]);

  const topRated = useMemo(
    () =>
      [...dishes]
        .filter((d) => (ratings.get(d.id)?.count ?? 0) >= 3)
        .sort((a, b) => (ratings.get(b.id) ?? NO_RATING).score - (ratings.get(a.id) ?? NO_RATING).score)
        .slice(0, 6),
    [ratings],
  );

  const budget = useMemo(
    () =>
      dishes
        .filter((d) => d.price <= 7 && d.category !== "Drinks")
        .sort((a, b) => (ratings.get(b.id) ?? NO_RATING).score - (ratings.get(a.id) ?? NO_RATING).score)
        .slice(0, 6),
    [ratings],
  );

  const latest = useMemo(
    () => [...reviews].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6),
    [reviews],
  );

  const fresh = dishes.filter((d) => d.tags.includes("new"));

  return (
    <div className="space-y-12">
      {weekly.length > 0 && (
        <section>
          <SectionHeader title={`🔥 ${t("home.weekly")}`} subtitle={t("home.weeklySub")} />
          <ol className="grid gap-3 md:grid-cols-5">
            {weekly.map(({ dish, stats }, i) => (
              <li key={dish.id}>
                <Link
                  href={`/dishes/${dish.id}`}
                  className="relative flex h-full flex-row items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-md md:flex-col md:items-start"
                >
                  <span
                    className={`absolute left-2 top-2 grid h-7 w-7 place-items-center rounded-full text-sm font-extrabold text-white shadow ${
                      i === 0 ? "bg-amber-400" : i === 1 ? "bg-stone-400" : i === 2 ? "bg-orange-700/80" : "bg-stone-800"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-orange-50 to-amber-100 text-4xl md:h-24 md:w-full">
                    {dish.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold leading-tight">{localized(lang, dish.name, dish.nameI18n)}</p>
                    <p className="truncate text-xs text-stone-500">{getCanteen(dish.canteenId)?.name}</p>
                    <div className="mt-1 flex items-center gap-1 text-xs">
                      <Stars value={stats.average} size="xs" />
                      <b>{stats.average.toFixed(1)}</b>
                    </div>
                    <p className="text-[11px] text-stone-500">{t("home.weeklyReviews", { n: stats.count })}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {offers.length > 0 && (
        <section>
          <SectionHeader title={`🏷️ ${t("home.offers")}`} subtitle={t("home.offersSub")} />
          <div className="flex snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
            {offers.map((p) => {
              const canteen = getCanteen(p.canteenId);
              const href = p.dishId ? `/dishes/${p.dishId}` : `/canteens/${p.canteenId}`;
              return (
                <Link
                  key={p.id}
                  href={href}
                  className={`w-72 shrink-0 snap-start rounded-2xl bg-gradient-to-br ${KIND_STYLE[p.kind]} p-4 text-white shadow-sm transition hover:shadow-md`}
                >
                  <span className="rounded-full bg-white/25 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
                    {t(`promo.${p.kind}` as Key)}
                  </span>
                  <p className="mt-2 font-semibold leading-snug">{p.title}</p>
                  {p.description && <p className="mt-1 text-sm text-white/85">{p.description}</p>}
                  <p className="mt-3 text-xs text-white/80">
                    {p.stallId ? `${getStall(p.stallId)?.name} · ` : ""}
                    {canteen?.name}
                  </p>
                  <p className="text-xs text-white/70">{t("promo.until", { date: formatDateIn(lang, p.validTo) })}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section>
        <SectionHeader title={`⭐ ${t("home.topRated")}`} subtitle={t("home.topRatedSub")} href="/dishes?sort=top" />
        <Grid items={topRated} />
      </section>

      <section>
        <SectionHeader title={`💸 ${t("home.budget")}`} subtitle={t("home.budgetSub")} href="/dishes?max=7&sort=top" />
        <Grid items={budget} />
      </section>

      {fresh.length > 0 && (
        <section>
          <SectionHeader title={`✨ ${t("home.new")}`} href="/dishes?tag=new" />
          <Grid items={fresh} />
        </section>
      )}

      <section>
        <SectionHeader title={`💬 ${t("home.latest")}`} subtitle={t("home.latestSub")} />
        <div className="grid gap-3 md:grid-cols-2">
          {latest.map((r) => {
            const dish = getDish(r.dishId);
            if (!dish) return null;
            return (
              <Link
                key={r.id}
                href={`/dishes/${dish.id}#reviews`}
                className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/70 transition hover:shadow-md"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-2xl">{dish.emoji}</span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{localized(lang, dish.name, dish.nameI18n)}</p>
                  <p className="text-xs text-stone-500">
                    {getCanteen(dish.canteenId)?.name} · {formatDateIn(lang, r.createdAt)}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <Stars value={r.rating} size="xs" />
                    <span className="text-xs font-medium text-stone-600">{r.authorName}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-stone-600">“{r.comment}”</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
