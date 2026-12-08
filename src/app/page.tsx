import Link from "next/link";
import { CanteenCard } from "@/components/CanteenCard";
import { HomeSearch } from "@/components/HomeSearch";
import { HomeSections } from "@/components/HomeSections";
import { T } from "@/components/T";
import { canteens, dishes } from "@/lib/data";
import type { Key } from "@/lib/i18n";

const QUICK: { emoji: string; label: Key; href: string }[] = [
  { emoji: "🍛", label: "cat.Rice", href: "/dishes?category=Rice" },
  { emoji: "🍜", label: "cat.Noodles", href: "/dishes?category=Noodles" },
  { emoji: "🥗", label: "tag.vegetarian", href: "/dishes?tag=vegetarian" },
  { emoji: "☪️", label: "tag.halal", href: "/dishes?tag=halal" },
  { emoji: "🌶️", label: "tag.spicy", href: "/dishes?tag=spicy" },
  { emoji: "💸", label: "quick.under7", href: "/dishes?max=7" },
  { emoji: "🧋", label: "cat.Drinks", href: "/dishes?category=Drinks" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600 text-white">
        <div className="absolute -right-10 -top-10 select-none text-[12rem] leading-none opacity-15" aria-hidden>
          🍜
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            <T k="home.kicker" />
          </p>
          <h1 className="mt-2 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            <T k="home.title" />
          </h1>
          <p className="mt-3 max-w-xl text-lg text-white/90">
            <T k="home.subtitle" />
          </p>
          <HomeSearch />
          <div className="mt-5 flex flex-wrap gap-2">
            {QUICK.map((q) => (
              <Link key={q.href} href={q.href} className="rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium ring-1 ring-white/30 backdrop-blur hover:bg-white/25">
                {q.emoji} <T k={q.label} />
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/80">
            <T k="home.stats" vars={{ c: canteens.length, d: dishes.length }} />
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10">
        <section>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                🏫 <T k="home.canteens" />
              </h2>
              <p className="text-sm text-stone-500">
                <T k="home.canteensSub" />
              </p>
            </div>
            <Link href="/canteens" className="text-sm font-semibold text-orange-600 hover:underline">
              <T k="home.seeAll" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {canteens.slice(0, 3).map((c) => (
              <CanteenCard key={c.id} canteen={c} />
            ))}
          </div>
        </section>
        <HomeSections />
      </div>
    </>
  );
}
