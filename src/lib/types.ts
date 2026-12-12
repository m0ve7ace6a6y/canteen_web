/** One opening interval. `close` may go past midnight: "24:00" = midnight, "26:00" = 2 AM next day. */
export type Interval = { open: string; close: string };

/** Index 0 = Sunday … 6 = Saturday. An empty list means closed that day (e.g. the off day). */
export type WeeklyHours = [Interval[], Interval[], Interval[], Interval[], Interval[], Interval[], Interval[]];

/** A block on campus (B1, D6, LY3…). Opening hours belong to each stall. */
export type Canteen = {
  id: string;
  name: string;
  nameI18n?: I18nText;
  location: string;
  description: string;
  descriptionI18n?: I18nText;
  accent: string; // tailwind gradient classes for the cover
  emoji: string;
};

/** A shop inside a block, from the official cafeteria operation hours table. */
export type Stall = {
  id: string;
  canteenId: string;
  lot: string;
  name: string;
  /** Cuisine in English, e.g. "Middle East Cuisine". */
  cuisine: string;
  cuisineI18n?: I18nText;
  hours: WeeklyHours;
  /** Extra hours text from the table, e.g. "9 PM – 12 AM: BBQ supper". */
  hoursNote?: string;
  /** Closure during Chinese New Year / semester break (inclusive, YYYY-MM-DD). */
  closures?: { from: string; to: string }[];
  /** Special hours during the break instead of a closure. */
  breakNote?: string;
  comingSoon?: boolean;
};

export type DishCategory =
  | "Rice"
  | "Noodles"
  | "Western"
  | "Bread & Snacks"
  | "Soup"
  | "Drinks"
  | "Dessert";

export type DishTag = "halal" | "vegetarian" | "spicy" | "contains-nuts" | "seafood" | "new";

export type PricePoint = { date: string; price: number };

export type Dish = {
  id: string;
  stallId: string;
  canteenId: string;
  name: string;
  nameI18n?: I18nText;
  description: string;
  descriptionI18n?: I18nText;
  price: number;
  category: DishCategory;
  tags: DishTag[];
  emoji: string;
  /** Optional for now: the full dataset will fill this in later. */
  ingredients?: string[];
  /** Older prices, oldest first. The current price is `price`. (Not shown yet: planned for a later update.) */
  priceHistory?: PricePoint[];
  soldOut?: boolean;
  /** ISO date the dish was last edited (for future canteen-admin edits). */
  updatedAt?: string;
};

export type Review = {
  id: string;
  dishId: string;
  /** Stable user id. Later this is the account id from the XMUM email login. */
  authorId: string;
  authorName: string;
  role: "student" | "staff";
  rating: number; // 1..5
  comment: string;
  createdAt: string; // ISO date
  updatedAt?: string;
  helpful: number;
};

export type User = {
  id: string;
  name: string;
  role: "student" | "staff";
  /** Filled in once XMUM email login is added in the final version. */
  email?: string;
};

/** Optional translated names, e.g. { zh: "椰浆饭" }. Falls back to `name`. */
export type I18nText = Partial<Record<"en" | "zh" | "ms" | "ru", string>>;

/**
 * A discount or special offer. Later, each canteen's admin account creates
 * these from an admin page; for now they live in src/data/promotions.ts.
 */
export type Promotion = {
  id: string;
  canteenId: string;
  stallId?: string;
  dishId?: string; // when set, the offer is shown on that dish
  kind: "discount" | "special" | "combo";
  title: string;
  description?: string;
  /** Promo price for `dishId`, if the offer is a price cut. */
  promoPrice?: number;
  validFrom: string; // YYYY-MM-DD
  validTo: string; // YYYY-MM-DD
  /** Days it applies (0 = Sunday). Omit for every day. */
  days?: number[];
};

/** Who may edit a canteen's menu and offers (future admin accounts). */
export type CanteenAdmin = {
  userId: string;
  canteenIds: string[];
  role: "canteen-admin" | "site-admin";
};
