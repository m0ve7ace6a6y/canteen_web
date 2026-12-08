"use client";

import { actions, useStore, useT } from "@/lib/store";

export function FavoriteButton({ dishId, className = "" }: { dishId: string; className?: string }) {
  const { favorites } = useStore();
  const t = useT();
  const active = favorites.includes(dishId);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? t("dish.unsave") : t("dish.save")}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        actions.toggleFavorite(dishId);
      }}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm ring-1 ring-black/5 backdrop-blur transition hover:scale-105 ${className}`}
    >
      <svg viewBox="0 0 24 24" className={`h-5 w-5 ${active ? "fill-rose-500 stroke-rose-500" : "fill-none stroke-stone-500"}`} strokeWidth={2}>
        <path d="M12 21s-7.5-4.6-9.5-9.2C1.1 8.4 3.2 5 6.6 5c2 0 3.4 1.1 4.4 2.6h2C14 6.1 15.4 5 17.4 5c3.4 0 5.5 3.4 4.1 6.8C19.5 16.4 12 21 12 21z" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
