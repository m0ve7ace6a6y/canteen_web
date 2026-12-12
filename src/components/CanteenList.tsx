"use client";

import { useState } from "react";
import { canteens, dishesOfCanteen, stallsOf } from "@/lib/data";
import { canteenStatus } from "@/lib/hours";
import { useNow, useT } from "@/lib/store";
import { CanteenCard } from "./CanteenCard";

export function CanteenList() {
  const now = useNow();
  const t = useT();
  const [q, setQ] = useState("");
  const [openOnly, setOpenOnly] = useState(false);

  const query = q.trim().toLowerCase();
  const list = canteens.filter((c) => {
    if (openOnly && now && canteenStatus(stallsOf(c.id), now).open === 0) return false;
    if (!query) return true;
    const hay = [
      c.name,
      ...Object.values(c.nameI18n ?? {}),
      c.location,
      c.description,
      ...stallsOf(c.id).flatMap((s) => [s.name, s.cuisine]),
      ...dishesOfCanteen(c.id).map((d) => d.name),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  });

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("canteens.searchPh")}
          className="h-11 flex-1 rounded-xl bg-white px-4 shadow-sm ring-1 ring-stone-200 outline-none focus:ring-2 focus:ring-orange-400"
        />
        <label className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium shadow-sm ring-1 ring-stone-200">
          <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} className="accent-orange-500" />
          {t("open.now")}
        </label>
      </div>
      <p className="mt-4 text-sm text-stone-500">{t("canteens.count", { n: list.length })}</p>
      <div className="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <CanteenCard key={c.id} canteen={c} />
        ))}
      </div>
      {list.length === 0 && <p className="mt-8 text-center text-stone-500">{t("canteens.none")}</p>}
    </>
  );
}
