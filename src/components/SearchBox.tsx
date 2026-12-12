"use client";

import { useT } from "@/lib/store";

/** Home page search: sends the query to the dishes page. */
export function SearchBox() {
  const t = useT();
  return (
    <form action="/dishes" className="mt-6 flex max-w-xl gap-2">
      <input
        name="q"
        placeholder={t("home.searchPh")}
        aria-label={t("home.search")}
        className="h-12 min-w-0 flex-1 rounded-xl bg-white px-4 text-stone-900 shadow-lg outline-none placeholder:text-stone-400 focus:ring-4 focus:ring-white/40"
      />
      <button className="h-12 rounded-xl bg-stone-900 px-5 font-semibold shadow-lg hover:bg-stone-800">{t("home.search")}</button>
    </form>
  );
}
