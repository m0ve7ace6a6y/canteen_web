"use client";

import Link from "next/link";
import { dishesOfCanteen, formatPrice, stallsOf } from "@/lib/data";
import type { Canteen } from "@/lib/types";
import { localized, useLang, useT } from "@/lib/store";
import { OpenBadge } from "./OpenBadge";

export function CanteenCard({ canteen }: { canteen: Canteen }) {
  const t = useT();
  const lang = useLang();
  const items = dishesOfCanteen(canteen.id);
  const prices = items.map((d) => d.price);
  return (
    <Link
      href={`/canteens/${canteen.id}`}
      className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className={`relative flex h-28 items-end bg-gradient-to-br ${canteen.accent} p-4`}>
        <span className="absolute right-4 top-3 text-5xl drop-shadow">{canteen.emoji}</span>
        <div className="rounded-full bg-white/95 shadow-sm">
          <OpenBadge canteen={canteen} />
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-stone-900 group-hover:text-orange-600">{localized(lang, canteen.name, canteen.nameI18n)}</h3>
        <p className="text-sm text-stone-500">📍 {canteen.location}</p>
        <p className="mt-2 line-clamp-2 text-sm text-stone-600">{canteen.description}</p>
        <div className="mt-3 flex gap-4 text-xs text-stone-500">
          <span>{t("canteen.stalls", { n: stallsOf(canteen.id).length })}</span>
          <span>{t("canteen.dishes", { n: items.length })}</span>
          {prices.length > 0 && (
            <span>
              {formatPrice(Math.min(...prices))} – {formatPrice(Math.max(...prices))}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
