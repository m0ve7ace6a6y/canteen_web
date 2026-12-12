import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CanteenOffers } from "@/components/CanteenOffers";
import { DishBrowser } from "@/components/DishBrowser";
import { CanteenBadge } from "@/components/OpenBadge";
import { StallHoursPanel } from "@/components/StallHours";
import { T } from "@/components/T";
import { canteens, dishesOfCanteen, getCanteen } from "@/lib/data";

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

  return (
    <>
      <section className={`bg-gradient-to-br ${canteen.accent} text-white`}>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
          <Link href="/canteens" className="text-sm font-medium text-white/80 hover:text-white">
            <T k="canteen.back" />
          </Link>
          <div className="mt-3 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">{canteen.name}</h1>
              <p className="mt-1 text-white/90">📍 {canteen.location}</p>
              <p className="mt-3 hidden max-w-2xl text-white/90 sm:block">{canteen.description}</p>
              <div className="mt-4 inline-flex rounded-full bg-white">
                <CanteenBadge canteenId={canteen.id} />
              </div>
            </div>
            <span className="hidden text-7xl drop-shadow sm:block">{canteen.emoji}</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:py-8 lg:grid-cols-[1fr_320px] lg:gap-8">
        <div className="min-w-0">
          <Suspense>
            <DishBrowser dishes={dishesOfCanteen(canteen.id)} scopeCanteenId={canteen.id} />
          </Suspense>
        </div>

        <aside className="order-first space-y-4 lg:sticky lg:top-24 lg:order-none lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <CanteenOffers canteenId={canteen.id} />
          <StallHoursPanel canteenId={canteen.id} />
        </aside>
      </div>
    </>
  );
}
