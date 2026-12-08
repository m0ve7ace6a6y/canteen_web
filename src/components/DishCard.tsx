"use client";

import Link from "next/link";
import { formatPrice, getCanteen, getStall } from "@/lib/data";
import { NO_RATING, localized, useActivePromotions, useLang, useRatings, useT } from "@/lib/store";
import type { Dish } from "@/lib/types";
import { FavoriteButton } from "./FavoriteButton";
import { Stars } from "./Stars";
import { Tag } from "./Tag";

export function DishCard({ dish, showPlace = true }: { dish: Dish; showPlace?: boolean }) {
  const stats = useRatings().get(dish.id) ?? NO_RATING;
  const stall = getStall(dish.stallId);
  const canteen = getCanteen(dish.canteenId);
  const t = useT();
  const lang = useLang();
  const promo = useActivePromotions().find((p) => p.dishId === dish.id);
  return (
    <Link
      href={`/dishes/${dish.id}`}
      className="group relative flex gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative grid h-24 w-24 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-orange-50 to-amber-100 text-5xl">
        <span className={dish.soldOut ? "opacity-40 grayscale" : ""}>{dish.emoji}</span>
        {dish.soldOut && (
          <span className="absolute bottom-1 rounded-full bg-stone-800 px-2 py-0.5 text-[10px] font-semibold text-white">{t("dish.soldOut")}</span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2 pr-9">
          <h3 className="font-semibold leading-tight text-stone-900 group-hover:text-orange-600">{localized(lang, dish.name, dish.nameI18n)}</h3>
        </div>
        {showPlace && (
          <p className="mt-0.5 truncate text-xs text-stone-500">
            {stall?.name} · {canteen?.name}
          </p>
        )}
        <div className="mt-1 flex items-center gap-1.5 text-xs text-stone-600">
          {stats.count ? (
            <>
              <Stars value={stats.average} size="xs" />
              <span className="font-semibold text-stone-800">{stats.average.toFixed(1)}</span>
              <span>({stats.count})</span>
            </>
          ) : (
            <span className="text-stone-400">{t("dish.noRatings")}</span>
          )}
        </div>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {dish.tags.slice(0, 3).map((t) => (
            <Tag key={t} tag={t} />
          ))}
        </div>
        <div className="mt-auto flex items-baseline gap-2 pt-1.5">
          {promo?.promoPrice !== undefined ? (
            <>
              <span className="text-base font-bold text-rose-600">{formatPrice(promo.promoPrice)}</span>
              <span className="text-xs text-stone-400 line-through">{formatPrice(dish.price)}</span>
              <span className="rounded bg-rose-100 px-1.5 text-[10px] font-bold uppercase text-rose-700">{t(`promo.${promo.kind}`)}</span>
            </>
          ) : (
            <span className="text-base font-bold text-stone-900">{formatPrice(dish.price)}</span>
          )}
        </div>
      </div>
      <FavoriteButton dishId={dish.id} className="absolute right-3 top-3" />
    </Link>
  );
}
