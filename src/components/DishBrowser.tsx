"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { canteens, categories, getCanteen, getStall, stalls as allStalls, tagLabels } from "@/lib/data";
import type { Key } from "@/lib/i18n";
import { openStatus } from "@/lib/hours";
import { NO_RATING, localized, useLang, useNow, useRatings, useT } from "@/lib/store";
import type { Dish, DishCategory, DishTag } from "@/lib/types";
import { DishCard } from "./DishCard";

type Sort = "top" | "price-asc" | "price-desc" | "reviews" | "name";

const SORTS: { value: Sort; label: Key }[] = [
  { value: "top", label: "sort.top" },
  { value: "reviews", label: "sort.reviews" },
  { value: "price-asc", label: "sort.priceAsc" },
  { value: "price-desc", label: "sort.priceDesc" },
  { value: "name", label: "sort.name" },
];

const PAGE = 24;

const FILTER_TAGS: DishTag[] = ["halal", "vegetarian", "spicy", "seafood", "new"];

export function DishBrowser({
  dishes,
  scopeCanteenId,
}: {
  dishes: Dish[];
  /** When set, the browser is shown inside one canteen: group by stall and hide the canteen filter. */
  scopeCanteenId?: string;
}) {
  const params = useSearchParams();
  const ratings = useRatings();
  const now = useNow();
  const t = useT();
  const lang = useLang();
  const [limit, setLimit] = useState(PAGE);

  const maxPrice = Math.ceil(Math.max(...dishes.map((d) => d.price)));
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<DishCategory | "">((params.get("category") as DishCategory) ?? "");
  const [tags, setTags] = useState<DishTag[]>(() => {
    const t = params.get("tag") as DishTag | null;
    return t && t in tagLabels ? [t] : [];
  });
  const [noNuts, setNoNuts] = useState(false);
  const [priceCap, setPriceCap] = useState(Number(params.get("max")) || maxPrice);
  const [minRating, setMinRating] = useState(0);
  const [canteenId, setCanteenId] = useState(params.get("canteen") ?? "");
  const [openOnly, setOpenOnly] = useState(false);
  const [hideSoldOut, setHideSoldOut] = useState(false);
  const [sort, setSort] = useState<Sort>((params.get("sort") as Sort) ?? "top");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = dishes.filter((d) => {
      if (category && d.category !== category) return false;
      if (tags.some((t) => !d.tags.includes(t))) return false;
      if (noNuts && d.tags.includes("contains-nuts")) return false;
      if (d.price > priceCap) return false;
      if (canteenId && d.canteenId !== canteenId) return false;
      if (hideSoldOut && d.soldOut) return false;
      const stats = ratings.get(d.id) ?? NO_RATING;
      if (minRating && stats.average < minRating) return false;
      if (openOnly && now) {
        const c = getCanteen(d.canteenId);
        if (!c || !openStatus(c, now).open) return false;
      }
      if (q) {
        const hay = [
          d.name,
          ...Object.values(d.nameI18n ?? {}),
          d.description,
          d.category,
          getStall(d.stallId)?.name,
          getStall(d.stallId)?.cuisine,
          getCanteen(d.canteenId)?.name,
          ...(d.ingredients ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
      }
      return true;
    });
    const r = (d: Dish) => ratings.get(d.id) ?? NO_RATING;
    return list.sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "reviews":
          return r(b).count - r(a).count;
        case "name":
          return localized(lang, a.name, a.nameI18n).localeCompare(localized(lang, b.name, b.nameI18n));
        default:
          return r(b).score - r(a).score;
      }
    });
  }, [dishes, query, category, tags, noNuts, priceCap, canteenId, hideSoldOut, minRating, openOnly, now, ratings, sort, lang]);

  const activeCount =
    (category ? 1 : 0) +
    tags.length +
    (noNuts ? 1 : 0) +
    (priceCap < maxPrice ? 1 : 0) +
    (minRating ? 1 : 0) +
    (canteenId ? 1 : 0) +
    (openOnly ? 1 : 0) +
    (hideSoldOut ? 1 : 0);

  const reset = () => {
    setQuery("");
    setCategory("");
    setTags([]);
    setNoNuts(false);
    setPriceCap(maxPrice);
    setMinRating(0);
    setCanteenId("");
    setOpenOnly(false);
    setHideSoldOut(false);
  };

  const toggleTag = (t: DishTag) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ring-1 transition ${
      active ? "bg-stone-900 text-white ring-stone-900" : "bg-white text-stone-700 ring-stone-200 hover:ring-stone-400"
    }`;

  const stallGroups = scopeCanteenId
    ? allStalls
        .filter((s) => s.canteenId === scopeCanteenId)
        .map((s) => ({ stall: s, items: filtered.filter((d) => d.stallId === s.id) }))
        .filter((g) => g.items.length > 0)
    : null;

  return (
    <div>
      {/* Search + controls */}
      <div className="sticky top-16 z-20 -mx-4 border-b border-stone-200/70 bg-stone-50/95 px-4 pb-3 pt-3 backdrop-blur">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <span className="sr-only">{t("browse.searchAll")}</span>
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 stroke-stone-400" fill="none" strokeWidth={2}>
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              }}
              placeholder={scopeCanteenId ? t("browse.searchCanteen") : t("browse.searchAll")}
              className="h-11 w-full rounded-xl bg-white pl-10 pr-3 text-[15px] shadow-sm ring-1 ring-stone-200 outline-none placeholder:text-stone-400 focus:ring-2 focus:ring-orange-400"
            />
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="hidden h-11 rounded-xl bg-white px-3 text-sm shadow-sm ring-1 ring-stone-200 outline-none sm:block"
            aria-label={t("browse.sort")}
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {t(s.label)}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowFilters((s) => !s)}
            className={`flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium shadow-sm ring-1 ${showFilters || activeCount ? "bg-orange-500 text-white ring-orange-500" : "bg-white text-stone-700 ring-stone-200"}`}
            aria-expanded={showFilters}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth={2}>
              <path d="M4 6h16M7 12h10M10 18h4" />
            </svg>
            {t("browse.filters")}
            {activeCount > 0 && ` (${activeCount})`}
          </button>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          <button className={chip(!category)} onClick={() => setCategory("")}>
            {t("browse.all")}
          </button>
          {categories.map((c) => (
            <button key={c} className={chip(category === c)} onClick={() => setCategory(category === c ? "" : c)}>
              {t(`cat.${c}`)}
            </button>
          ))}
        </div>

        {showFilters && (
          <div className="mt-3 grid gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-500">{t("browse.dietary")}</p>
              <div className="flex flex-wrap gap-1.5">
                {FILTER_TAGS.map((tg) => (
                  <button key={tg} className={chip(tags.includes(tg))} onClick={() => toggleTag(tg)}>
                    {t(`tag.${tg}`)}
                  </button>
                ))}
                <button className={chip(noNuts)} onClick={() => setNoNuts((v) => !v)}>
                  {t("browse.noNuts")}
                </button>
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-500">
                {t("browse.maxPrice")}: <span className="text-stone-900">RM {priceCap}</span>
              </p>
              <input
                type="range"
                min={2}
                max={maxPrice}
                step={1}
                value={priceCap}
                onChange={(e) => setPriceCap(Number(e.target.value))}
                className="w-full accent-orange-500"
              />
              <div className="mt-1 flex gap-1.5">
                {[5, 10, 15].filter((v) => v < maxPrice).map((v) => (
                  <button key={v} className={chip(priceCap === v)} onClick={() => setPriceCap(v)}>
                    ≤ RM{v}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-500">{t("browse.minRating")}</p>
              <div className="flex flex-wrap gap-1.5">
                {[0, 3, 4, 4.5].map((v) => (
                  <button key={v} className={chip(minRating === v)} onClick={() => setMinRating(v)}>
                    {v === 0 ? t("browse.any") : `${v}★+`}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{t("browse.more")}</p>
              {!scopeCanteenId && (
                <select
                  value={canteenId}
                  onChange={(e) => setCanteenId(e.target.value)}
                  className="h-9 w-full rounded-lg bg-white px-2 text-sm ring-1 ring-stone-200"
                  aria-label={t("nav.canteens")}
                >
                  <option value="">{t("browse.allCanteens")}</option>
                  {canteens.map((c) => (
                    <option key={c.id} value={c.id}>
                      {localized(lang, c.name, c.nameI18n)}
                    </option>
                  ))}
                </select>
              )}
              <label className="flex items-center gap-2 text-sm text-stone-700">
                <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} className="accent-orange-500" />
                {t("browse.openOnly")}
              </label>
              <label className="flex items-center gap-2 text-sm text-stone-700">
                <input type="checkbox" checked={hideSoldOut} onChange={(e) => setHideSoldOut(e.target.checked)} className="accent-orange-500" />
                {t("browse.hideSoldOut")}
              </label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-9 w-full rounded-lg bg-white px-2 text-sm ring-1 ring-stone-200 sm:hidden"
                aria-label={t("browse.sort")}
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {t("browse.sort")}: {t(s.label)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
        <span>{t("browse.count", { n: filtered.length })}</span>
        {(activeCount > 0 || query) && (
          <button onClick={reset} className="font-medium text-orange-600 hover:underline">
            {t("browse.clear")}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border-2 border-dashed border-stone-200 p-10 text-center">
          <p className="text-4xl">🥲</p>
          <p className="mt-2 font-medium text-stone-700">{t("browse.none")}</p>
          <button onClick={reset} className="mt-3 text-sm font-medium text-orange-600 hover:underline">
            {t("browse.clearFilters")}
          </button>
        </div>
      ) : stallGroups && sort === "top" && !query ? (
        <div className="mt-4 space-y-8">
          {stallGroups.map(({ stall, items }) => (
            <section key={stall.id} id={stall.id} className="scroll-mt-40">
              <h3 className="mb-3 flex items-baseline gap-2 text-lg font-semibold">
                {stall.name}
                <span className="text-sm font-normal text-stone-500">{stall.cuisine}</span>
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((d) => (
                  <DishCard key={d.id} dish={d} showPlace={false} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
