import { canteens, dishes, stalls } from "@/data/canteens";
import type { DishCategory, DishTag, Review } from "./types";

export { canteens, dishes, stalls };

export const SITE_NAME = "Makan@XMUM";

export const categories: DishCategory[] = [
  "Rice",
  "Noodles",
  "Western",
  "Bread & Snacks",
  "Soup",
  "Drinks",
  "Dessert",
];

export const tagLabels: Record<DishTag, { label: string; className: string }> = {
  halal: { label: "Halal", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  vegetarian: { label: "Vegetarian", className: "bg-lime-50 text-lime-700 ring-lime-200" },
  spicy: { label: "Spicy", className: "bg-red-50 text-red-700 ring-red-200" },
  "contains-nuts": { label: "Contains nuts", className: "bg-amber-50 text-amber-800 ring-amber-200" },
  seafood: { label: "Seafood", className: "bg-sky-50 text-sky-700 ring-sky-200" },
  new: { label: "New", className: "bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200" },
};

export const getCanteen = (id: string) => canteens.find((c) => c.id === id);
export const getStall = (id: string) => stalls.find((s) => s.id === id);
export const getDish = (id: string) => dishes.find((d) => d.id === id);
export const stallsOf = (canteenId: string) => stalls.filter((s) => s.canteenId === canteenId);
export const dishesOfStall = (stallId: string) => dishes.filter((d) => d.stallId === stallId);
export const dishesOfCanteen = (canteenId: string) => dishes.filter((d) => d.canteenId === canteenId);

export function formatPrice(n: number) {
  return `RM ${n.toFixed(2)}`;
}

export type RatingStats = {
  count: number;
  average: number; // 0 when no reviews
  /** Bayesian average, used for ranking so 1 review of 5★ doesn't beat 40 reviews of 4.6★. */
  score: number;
  distribution: [number, number, number, number, number]; // counts for 1..5 stars
};

const PRIOR_MEAN = 3.5;
const PRIOR_WEIGHT = 3;

export function ratingStats(reviews: Review[]): RatingStats {
  const distribution: RatingStats["distribution"] = [0, 0, 0, 0, 0];
  let sum = 0;
  for (const r of reviews) {
    distribution[r.rating - 1]++;
    sum += r.rating;
  }
  const count = reviews.length;
  return {
    count,
    average: count ? sum / count : 0,
    score: (sum + PRIOR_MEAN * PRIOR_WEIGHT) / (count + PRIOR_WEIGHT),
    distribution,
  };
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-MY", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur",
  });
}
