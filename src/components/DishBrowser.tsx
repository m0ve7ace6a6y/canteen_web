"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { categories, getCanteen, getStall, stalls as allStalls } from "@/lib/data";
import { stallStatus } from "@/lib/hours";
import type { Key } from "@/lib/i18n";
import { NO_RATING, localized, useLang, useNow, useRatings, useT } from "@/lib/store";
import type { Dish, DishCategory } from "@/lib/types";
import { DishCard } from "./DishCard";
import { StallBadge } from "./OpenBadge";

type Sort = "top" | "price-asc";
type Toggle = "halal" | "vegetarian" | "open";

const TOGGLES: { value: Toggle; label: Key }[] = [
  { value: "open", label: "open.now" },
  { value: "halal", label: "tag.halal" },
  { value: "vegetarian", label: "tag.vegetarian" },
];

const PAGE = 24;

export function DishBrowser({
  dishes,
  scopeCanteenId,
}: {
  dishes: Dish[];
  /** When set, the browser is shown inside one canteen and groups dishes by stall. */
  scopeCanteenId?: string;
}) {
  const params = useSearchParams();
  const ratings = useRatings();
  const now = useNow();
  const t = useT();
  const lang = useLang();

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<DishCategory | "">((params.get("category") as DishCategory) ?? "");
  const [toggles, setToggles] = useState<Toggle[]>(() => {
    const tag = params.get("tag");
    return tag === "halal" || tag === "vegetarian" ? [tag] : [];
  });
  const [sort, setSort] = useState<Sort>(params.get("sort") === "price-asc" ? "price-asc" : "top");
  const [limit, setLimit] = useState(PAGE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = dishes.filter((d) => {
      if (category && d.category !== category) return false;
      if (toggles.includes("halal") && !d.tags.includes("halal")) return false;
      if (toggles.includes("vegetarian") && !d.tags.includes("vegetarian")) return false;
      if (toggles.includes("open") && now) {
        const st = getStall(d.stallId);
        if (!st || !stallStatus(st, now).open) return false;
      }
      if (q) {
        const hay = [
          d.name,
          ...Object.values(d.nameI18n ?? {}),
          d.description,
          getStall(d.stallId)?.name,
          getStall(d.stallId)?.cuisine,
          ...Object.values(getStall(d.stallId)?.cuisineI18n ?? {}),
          getCanteen(d.canteenId)?.name,
          ...(d.ingredients ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
      }
      return true;
    });
    const score = (d: Dish) => (ratings.get(d.id) ?? NO_RATING).score;
    return list.sort((a, b) => (sort === "price-asc" ? a.price - b.price : score(b) - score(a)));
  }, [dishes, query, category, toggles, now, ratings, sort]);

  const flip = (v: Toggle) => setToggles((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));
  const reset = () => {
    setQuery("");
    setCategory("");
    setToggles([]);
  };

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ring-1 transition ${
      active ? "bg-stone-900 text-white ring-stone-900" : "bg-white text-stone-700 ring-stone-200 hover:ring-stone-400"
    }`;

  const grouped = scopeCanteenId && !query && sort === "top";
  const stallGroups = grouped
    ? allStalls
        .filter((s) => s.canteenId === scopeCanteenId)
        .map((s) => ({ stall: s, items: filtered.filter((d) => d.stallId === s.id) }))
        .filter((g) => g.items.length > 0)
    : [];

  return (
    <div>
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-20 md:top-16 -mx-4 space-y-3 border-b border-stone-200/70 bg-stone-50/95 px-4 py-3 backdrop-blur">
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(PAGE);
            }}
            placeholder={scopeCanteenId ? t("browse.searchCanteen") : t("browse.searchAll")}
            aria-label={t("browse.searchAll")}
            className="h-11 min-w-0 flex-1 rounded-xl bg-white px-4 text-base shadow-sm ring-1 ring-stone-200 outline-none placeholder:text-stone-400 focus:ring-2 focus:ring-orange-400"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-11 w-28 shrink-0 rounded-xl bg-white px-2 text-sm shadow-sm sm:w-auto sm:px-3 ring-1 ring-stone-200 outline-none"
            aria-label={t("browse.sort")}
          >
            <option value="top">{t("sort.top")}</option>
            <option value="price-asc">{t("sort.priceAsc")}</option>
          </select>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {TOGGLES.map((tg) => (
            <button key={tg.value} className={chip(toggles.includes(tg.value))} onClick={() => flip(tg.value)}>
              {t(tg.label)}
            </button>
          ))}
          <span className="mx-1 w-px shrink-0 bg-stone-200" aria-hidden />
          {categories.map((c) => (
            <button key={c} className={chip(category === c)} onClick={() => setCategory(category === c ? "" : c)}>
              {t(`cat.${c}`)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border-2 border-dashed border-stone-200 p-10 text-center">
          <p className="font-medium text-stone-700">{t("browse.none")}</p>
          <button onClick={reset} className="mt-3 text-sm font-medium text-orange-600 hover:underline">
            {t("browse.clearFilters")}
          </button>
        </div>
      ) : grouped ? (
        <div className="mt-6 space-y-8">
          {stallGroups.map(({ stall, items }) => (
            <section key={stall.id} id={stall.id} className="scroll-mt-40">
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold">{stall.name}</h3>
                <StallBadge stall={stall} />
                <p className="w-full text-sm text-stone-500">
                  {t("stall.lot", { lot: stall.lot })} · {localized(lang, stall.cuisine, stall.cuisineI18n)}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {items.map((d) => (
                  <DishCard key={d.id} dish={d} showPlace={false} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <>
          <div className={`mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 ${scopeCanteenId ? "" : "lg:grid-cols-3"}`}>
            {filtered.slice(0, limit).map((d) => (
              <DishCard key={d.id} dish={d} showPlace={!scopeCanteenId} />
            ))}
          </div>
          {filtered.length > limit && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setLimit((l) => l + PAGE)}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 shadow-sm ring-1 ring-stone-200 hover:ring-stone-400"
              >
                {t("browse.showMore", { n: filtered.length - limit })}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
