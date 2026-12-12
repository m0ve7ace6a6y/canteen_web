"use client";

import Link from "next/link";
import { formatPrice, getCanteen, getDish, getStall } from "@/lib/data";
import type { Key } from "@/lib/i18n";
import { localized, useActivePromotions, useLang, useT } from "@/lib/store";
import { FavoriteButton } from "./FavoriteButton";
import { StallBadge } from "./OpenBadge";
import { StallHoursDetail } from "./StallHours";
import { ReviewSection } from "./Reviews";
import { Tag } from "./Tag";

export function DishDetail({ id }: { id: string }) {
  const t = useT();
  const lang = useLang();
  const dish = getDish(id)!;
  const stall = getStall(dish.stallId)!;
  const canteen = getCanteen(dish.canteenId)!;
  const promo = useActivePromotions().find((p) => p.dishId === dish.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <nav className="text-sm text-stone-500">
        <Link href="/canteens" className="hover:text-stone-800">{t("dish.breadcrumb")}</Link>
        {" / "}
        <Link href={`/canteens/${canteen.id}`} className="hover:text-stone-800">{localized(lang, canteen.name, canteen.nameI18n)}</Link>
        {" / "}
        <Link href={`/canteens/${canteen.id}#${stall.id}`} className="hover:text-stone-800">{stall.name}</Link>
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <div className="flex flex-col gap-5 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200/70 sm:flex-row">
            <div className="relative grid h-32 w-full shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-50 to-amber-100 text-7xl sm:h-44 sm:w-44 sm:text-8xl">
              <span className={dish.soldOut ? "opacity-40 grayscale" : ""}>{dish.emoji}</span>
              {dish.soldOut && (
                <span className="absolute bottom-2 rounded-full bg-stone-800 px-3 py-1 text-xs font-semibold text-white">{t("dish.soldOutToday")}</span>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-orange-600">{t(`cat.${dish.category}` as Key)}</p>
                  <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{localized(lang, dish.name, dish.nameI18n)}</h1>
                </div>
                <FavoriteButton dishId={dish.id} className="shrink-0" />
              </div>
              <p className="mt-2 text-stone-600">{localized(lang, dish.description, dish.descriptionI18n)}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {dish.tags.map((tg) => (
                  <Tag key={tg} tag={tg} />
                ))}
              </div>
              {promo?.promoPrice !== undefined ? (
                <div className="mt-4">
                  <p className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-rose-600">{formatPrice(promo.promoPrice)}</span>
                    <span className="text-lg text-stone-400 line-through">{formatPrice(dish.price)}</span>
                  </p>
                  <p className="mt-1 inline-block rounded-lg bg-rose-50 px-2 py-1 text-sm text-rose-700">🏷️ {promo.title}</p>
                </div>
              ) : (
                <p className="mt-4 text-3xl font-bold">{formatPrice(dish.price)}</p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-stone-600">
                <span>🏪 {stall.name}</span>
                <span>·</span>
                <Link href={`/canteens/${canteen.id}`} className="font-medium text-stone-800 hover:text-orange-600">
                  {localized(lang, canteen.name, canteen.nameI18n)}
                </Link>
                <StallBadge stall={stall} detailed />
              </div>
              <details className="mt-2 text-sm">
                <summary className="cursor-pointer text-stone-500 hover:text-stone-800">🕒 {t("canteen.hours")}</summary>
                <div className="mt-2">
                  <StallHoursDetail stall={stall} />
                </div>
              </details>
            </div>
          </div>

          {dish.ingredients?.length ? (
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200/70">
              <h2 className="font-semibold">{t("dish.ingredients")}</h2>
              <p className="mt-1 text-sm text-stone-600">{dish.ingredients.join(", ")}</p>
            </div>
          ) : null}
        </div>

        <div>
          <ReviewSection dishId={dish.id} />
        </div>
      </div>
    </div>
  );
}
