import type { Metadata } from "next";
import { CanteenList } from "@/components/CanteenList";
import { T } from "@/components/T";

export const metadata: Metadata = { title: "Canteens" };

export default function CanteensPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:py-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        <T k="canteens.title" />
      </h1>
      <p className="mt-1 hidden text-stone-500 sm:block">
        <T k="canteens.subtitle" />
      </p>
      <div className="mt-6">
        <CanteenList />
      </div>
    </div>
  );
}
