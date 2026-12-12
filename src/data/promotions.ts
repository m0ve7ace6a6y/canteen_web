// DUMMY OFFERS. Made up for the demo; later each canteen's admin account will manage these.
import type { Promotion } from "@/lib/types";

export const promotions: Promotion[] = [
  {
    id: "promo-kopitiam-breakfast",
    canteenId: "d6",
    stallId: "d6-g02",
    dishId: "d6-g02-nasi-lemak-ayam-goreng",
    kind: "discount",
    title: "Breakfast deal: RM 1 off nasi lemak before 11 AM",
    promoPrice: 9.9,
    validFrom: "2026-11-01",
    validTo: "2027-06-30",
    days: [1, 2, 3, 4, 5],
  },
  {
    id: "promo-lakefront-combo",
    canteenId: "music-island",
    stallId: "music-island-gf",
    kind: "combo",
    title: "Study combo: any latte + cheesecake RM 22",
    validFrom: "2026-11-01",
    validTo: "2027-06-30",
  },
  {
    id: "promo-exam-week",
    canteenId: "d6",
    stallId: "d6-104",
    kind: "special",
    title: "Exam week: free iced tea with any chicken rice",
    description: "Show your student card.",
    validFrom: "2026-12-01",
    validTo: "2027-01-15",
  },
];
