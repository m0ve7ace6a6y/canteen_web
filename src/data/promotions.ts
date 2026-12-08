// DUMMY OFFERS. Later each canteen's admin account will manage these.
import type { Promotion } from "@/lib/types";

export const promotions: Promotion[] = [
  {
    id: "promo-nasi-lemak-breakfast",
    canteenId: "central-canteen",
    stallId: "cc-malay",
    dishId: "cc-malay-nasi-lemak-ayam-goreng",
    kind: "discount",
    title: "Breakfast deal: RM 1 off before 10 AM",
    promoPrice: 7.5,
    validFrom: "2026-11-01",
    validTo: "2027-06-30",
    days: [1, 2, 3, 4, 5],
  },
  {
    id: "promo-latte-friday",
    canteenId: "lakeside-cafe",
    stallId: "lc-cafe",
    dishId: "lc-cafe-iced-latte",
    kind: "discount",
    title: "Latte Friday: iced latte RM 7",
    promoPrice: 7,
    validFrom: "2026-11-01",
    validTo: "2027-06-30",
    days: [5],
  },
  {
    id: "promo-roti-teh",
    canteenId: "residence-canteen",
    stallId: "rc-mamak",
    kind: "combo",
    title: "Supper combo: roti canai + teh tarik RM 4",
    description: "Every night after 9 PM.",
    validFrom: "2026-11-01",
    validTo: "2027-06-30",
  },
  {
    id: "promo-exam-week",
    canteenId: "block-d-foodcourt",
    kind: "special",
    title: "Exam week: free drink with any chicken rice",
    description: "Show your student card.",
    validFrom: "2026-12-01",
    validTo: "2027-01-15",
  },
];
