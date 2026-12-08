import type { Metadata } from "next";
import { MyReviews } from "./MyReviews";

export const metadata: Metadata = { title: "My reviews" };

export default function MePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <MyReviews />
    </div>
  );
}
