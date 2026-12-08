import type { Metadata } from "next";
import { Suspense } from "react";
import { DishBrowser } from "@/components/DishBrowser";
import { T } from "@/components/T";
import { dishes } from "@/lib/data";

export const metadata: Metadata = { title: "All dishes" };

export default function DishesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight">
        <T k="dishes.title" />
      </h1>
      <p className="mt-1 text-stone-500">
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
