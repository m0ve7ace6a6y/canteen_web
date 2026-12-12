import type { Metadata } from "next";
import { Suspense } from "react";
import { DishBrowser } from "@/components/DishBrowser";
import { T } from "@/components/T";
import { dishes } from "@/lib/data";

export const metadata: Metadata = { title: "All dishes" };

export default function DishesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:py-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        <T k="dishes.title" />
      </h1>
      <p className="mt-1 hidden text-stone-500 sm:block">
        <T k="dishes.subtitle" />
      </p>
      <div className="mt-4">
        <Suspense fallback={<p className="py-10 text-center text-stone-400"><T k="dishes.loading" /></p>}>
          <DishBrowser dishes={dishes} />
        </Suspense>
      </div>
    </div>
  );
}
