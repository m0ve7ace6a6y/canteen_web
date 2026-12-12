# Makan@XMUM

A web app for XMUM students and staff: browse every canteen, its stalls, dishes and prices, see what's open right now, and rate dishes with stars and comments.

> **Status:** UI prototype. Canteens (blocks), stalls and opening hours are real, from the official cafeteria operation hours table. **Dishes, prices, reviews and offers are dummy data.** No backend yet: logins, reviews and favourites are saved in the browser (localStorage).

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other commands: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

## Features

- **Home:** search, category tiles, all canteens with how many stalls are open right now (Malaysia time), and the top 5 dishes this week.
- **Opening hours per stall:** off days, split hours (e.g. lunch break), closing after midnight, and CNY / semester-break closures.
- **Dishes:** search, quick toggles (open now, halal, vegetarian), categories, sort by rating or price.
- **Canteen page:** dishes grouped by stall with an open/closed badge, a stalls & opening hours panel, current offers.
- **Dish page:** price, tags, ingredients (when known), star rating summary and reviews.
- **Reviews:** 1–5 stars with a comment, one per person per dish (edit or delete), report button and a blocked-word filter.
- **Favourites** (♥ in the header) and a **My reviews** page.
- **Languages:** English, 中文, Bahasa Melayu, Русский.
- **Phones:** bottom tab bar, phone-sized layout, and "Add to Home Screen" support so it opens like an app.

## Where things live

| Path | What |
| --- | --- |
| `src/data/canteens.ts` | Real blocks and stalls: lot, trade name, cuisine, weekly hours, off day, CNY / semester-break closure. Each stall picks a dummy menu. |
| `src/data/dummyMenus.ts` | **Dummy** dishes per cuisine type. Replace with each stall's real menu. |
| `src/data/seedReviews.ts` | Dummy reviews. |
| `src/data/promotions.ts` | Dummy specials and offers. |
| `src/lib/types.ts` | Data model (Canteen, Stall, Dish, Review, Promotion, CanteenAdmin…). |
| `src/lib/i18n.ts` | All UI text in the 4 languages. Add a key to `en` and every other language. |
| `src/lib/store.ts` | Browser-side state (login, reviews, favourites, language). Swap for API calls when the backend arrives. |
| `src/lib/hours.ts` | Opening-hours logic (Malaysia time). |
| `src/components/` | UI components. |
| `src/app/` | Pages (Next.js App Router). |

### Adding real data

Hours are written in `src/data/canteens.ts` with small helpers (`daily`, `weekdayWeekend`, `offOn`). A closing time past midnight is written as `24:00` (midnight) or `26:00` (2 AM).

Each dish needs: `name`, `price`, `category`, `emoji`, `description`, and optionally `tags`, `ingredients`, `soldOut`, and translated names in `nameI18n` (e.g. `{ zh: "椰浆饭" }`). Dish ids are generated from the stall id and dish name.

## Roadmap

- XMUM email login (after approval from the IT office)
- Real database and hosting (e.g. Supabase + Vercel)
- Canteen admin accounts: each canteen edits its own menu, prices, sold-out status, discounts and offers (`Promotion` and `CanteenAdmin` types are ready)
- Admin page for reported reviews
- Price history (data field `priceHistory` already exists)
- Ingredients and allergens for all dishes
- Dish photos

Not an official XMUM website.
