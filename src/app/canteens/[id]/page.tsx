import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DishBrowser } from "@/components/DishBrowser";
import { HoursTable } from "@/components/HoursTable";
import { CanteenOffers } from "@/components/CanteenOffers";
import { OpenBadge } from "@/components/OpenBadge";
import { T } from "@/components/T";
import { canteens, dishesOfCanteen, getCanteen, stallsOf } from "@/lib/data";

export function generateStaticParams() {
  return canteens.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/canteens/[id]">): Promise<Metadata> {
  const { id } = await params;
  const c = getCanteen(id);
  return { title: c?.name ?? "Canteen", description: c?.description };
}

export default async function CanteenPage({ params }: PageProps<"/canteens/[id]">) {
  const { id } = await params;
  const canteen = getCanteen(id);
  if (!canteen) notFound();
  const stalls = stallsOf(canteen.id);
  const items = dishesOfCanteen(canteen.id);

  return (
    <>
      <section className={`bg-gradient-to-br ${canteen.accent} text-white`}>
        <div className="mx-auto max-w-6xl px-4 py-10">
          <Link href="/canteens" className="text-sm font-medium text-white/80 hover:text-white">
            <T k="canteen.back" />
          </Link>
          <div className="mt-3 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{canteen.name}</h1>
              <p className="mt-1 text-white/90">📍 {canteen.location}</p>
              <p className="mt-3 max-w-2xl text-white/90">{canteen.description}</p>
              <div className="mt-4 inline-flex rounded-full bg-white">
                <OpenBadge canteen={canteen} detailed />
              </div>
            </div>
            <span className="hidden text-7xl drop-shadow sm:block">{canteen.emoji}</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap gap-2">
            {stalls.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full bg-white px-3 py-1 text-sm text-stone-700 ring-1 ring-stone-200 hover:ring-stone-400">
                {s.name}
              </a>
            ))}
          </div>
          <Suspense>
            <DishBrowser dishes={items} scopeCanteenId={canteen.id} />
          </Suspense>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <CanteenOffers canteenId={canteen.id} />
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/70">
            <h2 className="mb-2 font-semibold">
              <T k="canteen.hours" />
            </h2>
            <HoursTable hours={canteen.hours} />
            {canteen.hoursNote && <p className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-800">ℹ️ {canteen.hoursNote}</p>}
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/70">
            <h2 className="mb-2 font-semibold">
              <T k="canteen.payment" />
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {canteen.paymentMethods.map((p) => (
                <span key={p} className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                  {p}
                </span>
              ))}
            </div>
            {canteen.seats && <p className="mt-3 text-sm text-stone-500">🪑 <T k="canteen.seats" vars={{ n: canteen.seats }} /></p>}
          </div>
        </aside>
      </div>
    </>
  );
}
