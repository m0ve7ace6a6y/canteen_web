import Link from "next/link";
import { CanteenCard } from "@/components/CanteenCard";
import { SearchBox } from "@/components/SearchBox";
import { T } from "@/components/T";
import { WeeklyTop } from "@/components/WeeklyTop";
import { canteens } from "@/lib/data";
import type { Key } from "@/lib/i18n";

const QUICK: { emoji: string; label: Key; href: string }[] = [
  { emoji: "🍛", label: "cat.Rice", href: "/dishes?category=Rice" },
  { emoji: "🍜", label: "cat.Noodles", href: "/dishes?category=Noodles" },
  { emoji: "🧋", label: "cat.Drinks", href: "/dishes?category=Drinks" },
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
          <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {QUICK.map((q) => (
              <Link key={q.href} href={q.href} className="shrink-0 rounded-full bg-white/15 px-3.5 py-2 text-sm font-medium ring-1 ring-white/30 hover:bg-white/25">
                {q.emoji} <T k={q.label} />
              </Link>
            ))}
          </div>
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
