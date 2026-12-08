"use client";

import Link from "next/link";
import { Stars } from "@/components/Stars";
import { getCanteen, getDish } from "@/lib/data";
import { actions, formatDateIn, localized, useStore, useT } from "@/lib/store";

export function MyReviews() {
  const { user, reviews, favorites, lang } = useStore();
  const t = useT();
  if (!user) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-stone-200/70">
        <p className="font-medium">{t("me.notLogged")}</p>
        <Link href="/login?next=/me" className="mt-3 inline-block rounded-full bg-orange-500 px-5 py-2 font-semibold text-white">
          {t("nav.login")}
        </Link>
      </div>
    );
  }
  const mine = reviews.filter((r) => r.authorId === user.id);
  const avg = mine.length ? mine.reduce((s, r) => s + r.rating, 0) / mine.length : 0;
  return (
    <>
      <div className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200/70">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-orange-100 text-2xl font-bold text-orange-700">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p className="text-sm text-stone-500">
            {t(user.role === "staff" ? "role.staff" : "role.student")}
          </p>
        </div>
        <button onClick={actions.logout} className="rounded-full px-4 py-2 text-sm text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50">
          {t("nav.logout")}
        </button>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        {[
          { n: mine.length, l: t("me.reviews") },
          { n: mine.length ? avg.toFixed(1) : "–", l: t("me.avg") },
          { n: favorites.length, l: t("me.favs") },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/70">
            <p className="text-2xl font-bold">{s.n}</p>
            <p className="text-xs text-stone-500">{s.l}</p>
          </div>
        ))}
      </div>
      <h2 className="mb-3 mt-8 text-lg font-semibold">{t("me.yourReviews")}</h2>
      {mine.length === 0 ? (
        <p className="rounded-2xl bg-white p-6 text-center text-sm text-stone-500 ring-1 ring-stone-200/70">
          {t("me.none")}
        </p>
      ) : (
        <div className="space-y-3">
          {mine.map((r) => {
            const d = getDish(r.dishId);
            if (!d) return null;
            return (
              <Link key={r.id} href={`/dishes/${d.id}#reviews`} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/70 hover:shadow-md">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-2xl">{d.emoji}</span>
                <div className="min-w-0">
                  <p className="font-semibold">{localized(lang, d.name, d.nameI18n)}</p>
                  <p className="text-xs text-stone-500">
                    {getCanteen(d.canteenId)?.name} · {formatDateIn(lang, r.createdAt)}
                  </p>
                  <Stars value={r.rating} size="xs" />
                  <p className="mt-1 line-clamp-2 text-sm text-stone-600">{r.comment}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
