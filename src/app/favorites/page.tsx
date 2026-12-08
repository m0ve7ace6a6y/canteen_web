import type { Metadata } from "next";
import { T } from "@/components/T";
import { FavoritesList } from "./FavoritesList";

export const metadata: Metadata = { title: "Favourites" };

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight">
        <T k="fav.title" />
      </h1>
      <p className="mt-1 text-stone-500">
        <T k="fav.subtitle" />
      </p>
      <div className="mt-6">
        <FavoritesList />
      </div>
    </div>
  );
}
