import Link from "next/link";
import { CanteenCard } from "@/components/CanteenCard";
import { SearchBox } from "@/components/SearchBox";
import { T } from "@/components/T";
import { WeeklyTop } from "@/components/WeeklyTop";
import { canteens } from "@/lib/data";
import type { Key } from "@/lib/i18n";

const CATEGORIES: { emoji: string; label: Key; href: string }[] = [
  { emoji: "🍛", label: "cat.Rice", href: "/dishes?category=Rice" },
  { emoji: "🍜", label: "cat.Noodles", href: "/dishes?category=Noodles" },
  { emoji: "🍝", label: "cat.Western", href: "/dishes?category=Western" },
  { emoji: "🥐", label: "cat.Bread & Snacks", href: "/dishes?category=Bread%20%26%20Snacks" },
  { emoji: "🍲", label: "cat.Soup", href: "/dishes?category=Soup" },
  { emoji: "🧋", label: "cat.Drinks", href: "/dishes?category=Drinks" },
  { emoji: "🍧", label: "cat.Dessert", href: "/dishes?category=Dessert" },
  { emoji: "☪️", label: "tag.halal", href: "/dishes?tag=halal" },
  { emoji: "🥗", label: "tag.vegetarian", href: "/dishes?tag=vegetarian" },
];

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-16">
          <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            <T k="home.title" />
          </h1>
          <SearchBox />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-6 sm:pt-10">
        <h2 className="mb-3 text-xl font-bold tracking-tight sm:text-2xl">
          <T k="home.categories" />
        </h2>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-9 sm:px-0">
          {CATEGORIES.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="flex w-20 shrink-0 flex-col items-center gap-1 rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-md sm:w-auto"
            >
              <span className="text-3xl">{c.emoji}</span>
              <span className="text-xs font-medium leading-tight text-stone-700">
                <T k={c.label} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-6 sm:py-10 lg:grid-cols-[1fr_360px] lg:gap-10">
        <section>
          <h2 className="mb-4 text-xl font-bold tracking-tight sm:text-2xl">
            🏫 <T k="home.canteens" />
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {canteens.map((c) => (
              <CanteenCard key={c.id} canteen={c} />
            ))}
          </div>
        </section>
        <div className="order-first lg:order-none">
          <WeeklyTop />
        </div>
      </div>
    </>
  );
}
