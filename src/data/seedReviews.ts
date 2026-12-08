// DUMMY REVIEWS. Generated deterministically so every page load looks the
// same. Replace with real reviews from the database later.

import type { Review } from "@/lib/types";
import { dishes } from "./canteens";

const names = [
  "Aiman", "Wei Ling", "Priya", "Daniel", "Nur Aisyah", "Jun Hao", "Farah", "Kevin",
  "Mei Xin", "Harith", "Sofia", "Arjun", "Yi Xuan", "Hakim", "Chloe", "Zhang Wei",
  "Dr. Tan", "Ms. Lim", "Mr. Rahman", "Siti",
];

const comments: Record<number, string[]> = {
  5: [
    "Honestly the best on campus. Generous portion and still hot when served.",
    "Worth every ringgit. I come back for this almost every day.",
    "Super tasty and the auntie is very friendly!",
    "Perfect after a long lab session. Highly recommend.",
    "Big portion for the price, really filling.",
  ],
  4: [
    "Pretty good, slightly salty today but still enjoyed it.",
    "Solid choice. The queue at lunch is long though, come early.",
    "Tasty, but a bit pricier than it used to be.",
    "Good value. Would be perfect with a bit more sauce.",
  ],
  3: [
    "It's okay. Nothing special but fills you up.",
    "Average. Some days great, some days not.",
    "Decent, but portion is smaller than before.",
  ],
  2: [
    "Was cold when I got it, and a bit oily.",
    "Not worth the price in my opinion.",
  ],
  1: ["Waited 25 minutes and the order was wrong. Disappointed."],
};

// Small deterministic PRNG (mulberry32) so seed data is stable.
function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function pickRating(rand: () => number, bias: number) {
  // bias between 0 (poor dish) and 1 (great dish)
  const x = rand() * 0.6 + bias * 0.4;
  if (x > 0.78) return 5;
  if (x > 0.55) return 4;
  if (x > 0.35) return 3;
  if (x > 0.2) return 2;
  return 1;
}

const START = Date.UTC(2026, 8, 1); // 1 Sep 2026
const END = Date.UTC(2026, 11, 7); // 7 Dec 2026

export const seedReviews: Review[] = dishes.flatMap((dish, i) => {
  const rand = rng(i * 7919 + 17);
  const bias = rand();
  const count = Math.floor(rand() * 9); // 0..8 reviews
  return Array.from({ length: count }, (_, j) => {
    const rating = pickRating(rand, bias);
    const pool = comments[rating];
    const name = names[Math.floor(rand() * names.length)];
    const staff = name.startsWith("Dr.") || name.startsWith("Ms.") || name.startsWith("Mr.");
    const created = new Date(START + Math.floor(rand() * (END - START)));
    return {
      id: `seed-${dish.id}-${j}`,
      dishId: dish.id,
      authorName: name,
      authorId: `seed-${name.toLowerCase().replace(/[^a-z]/g, "")}`,
      role: staff ? "staff" : "student",
      rating,
      comment: pool[Math.floor(rand() * pool.length)],
      createdAt: created.toISOString(),
      helpful: Math.floor(rand() * 12),
    } satisfies Review;
  });
});
