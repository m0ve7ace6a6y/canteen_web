import type { Metadata } from "next";
import { CanteenList } from "@/components/CanteenList";
import { T } from "@/components/T";

export const metadata: Metadata = { title: "Canteens" };

export default function CanteensPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight">
        <T k="canteens.title" />
      </h1>
      <p className="mt-1 text-stone-500">
        <T k="canteens.subtitle" />
      </p>
      <div className="mt-6">
        <CanteenList />
      </div>
    </div>
  );
}
