"use client";

import Link from "next/link";
import { DishCard } from "@/components/DishCard";
import { getDish } from "@/lib/data";
import { useStore, useT } from "@/lib/store";

export function FavoritesList() {
  const { favorites } = useStore();
  const t = useT();
  const items = favorites.map(getDish).filter((d) => d !== undefined);
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-stone-200 p-10 text-center">
        <p className="text-4xl">🤍</p>
        <p className="mt-2 font-medium text-stone-700">{t("fav.empty")}</p>
        <p className="text-sm text-stone-500">{t("fav.emptySub")}</p>
        <Link href="/dishes" className="mt-4 inline-block rounded-full bg-orange-500 px-5 py-2 font-semibold text-white hover:bg-orange-600">
          {t("fav.browse")}
        </Link>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((d) => (
        <DishCard key={d.id} dish={d} />
      ))}
    </div>
  );
}
