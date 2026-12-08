"use client";

import Link from "next/link";
import type { Key } from "@/lib/i18n";
import { formatDateIn, useActivePromotions, useLang, useT } from "@/lib/store";

export function CanteenOffers({ canteenId }: { canteenId: string }) {
  const t = useT();
  const lang = useLang();
  const offers = useActivePromotions().filter((p) => p.canteenId === canteenId);
  if (offers.length === 0) return null;
  return (
    <div className="rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 p-4 shadow-sm ring-1 ring-rose-200/70">
      <h2 className="mb-2 font-semibold">🏷️ {t("canteen.offers")}</h2>
      <ul className="space-y-3">
        {offers.map((p) => {
          const body = (
            <>
              <span className="rounded bg-rose-100 px-1.5 text-[10px] font-bold uppercase text-rose-700">{t(`promo.${p.kind}` as Key)}</span>
              <p className="mt-1 text-sm font-medium text-stone-800">{p.title}</p>
              {p.description && <p className="text-xs text-stone-600">{p.description}</p>}
              <p className="text-[11px] text-stone-500">{t("promo.until", { date: formatDateIn(lang, p.validTo) })}</p>
            </>
          );
          return (
            <li key={p.id}>
              {p.dishId ? (
                <Link href={`/dishes/${p.dishId}`} className="block hover:opacity-80">
                  {body}
                </Link>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
