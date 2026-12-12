import type { Metadata } from "next";
import { T } from "@/components/T";
import { FavoritesList } from "./FavoritesList";

export const metadata: Metadata = { title: "Favourites" };

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:py-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        <T k="fav.title" />
      </h1>
      <p className="mt-1 hidden text-stone-500 sm:block">
        <T k="fav.subtitle" />
      </p>
      <div className="mt-6">
        <FavoritesList />
      </div>
    </div>
  );
}
