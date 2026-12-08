// DUMMY DATA. These canteens, stalls, dishes and prices are made up for
// building the UI. Replace this file with the real dataset (≈70 canteens).

import type { Canteen, Dish, DishCategory, DishTag, Stall, WeeklyHours } from "@/lib/types";

const weekday = (open: string, close: string) => ({ open, close });

const MON_SAT = (open: string, close: string, sat?: [string, string]): WeeklyHours => [
  null,
  weekday(open, close),
  weekday(open, close),
  weekday(open, close),
  weekday(open, close),
  weekday(open, close),
  sat ? weekday(sat[0], sat[1]) : null,
];

const EVERY_DAY = (open: string, close: string): WeeklyHours => [
  weekday(open, close),
  weekday(open, close),
  weekday(open, close),
  weekday(open, close),
  weekday(open, close),
  weekday(open, close),
  weekday(open, close),
];

export const canteens: Canteen[] = [
  {
    id: "central-canteen",
    name: "Central Canteen",
    location: "Ground floor, Block A",
    description: "The biggest food hall on campus, with rice, noodles and western stalls under one roof.",
    hours: MON_SAT("07:30", "20:00", ["08:00", "15:00"]),
    paymentMethods: ["Cash", "Campus card", "DuitNow QR", "Touch 'n Go"],
    seats: 420,
    accent: "from-orange-400 to-rose-500",
    emoji: "🍛",
  },
  {
    id: "lakeside-cafe",
    name: "Lakeside Café",
    location: "Beside the lake, near Block B",
    description: "Coffee, toast and light bites with a view. Popular for study breaks.",
    hours: EVERY_DAY("08:00", "22:00"),
    paymentMethods: ["DuitNow QR", "Touch 'n Go", "Card"],
    seats: 80,
    accent: "from-sky-400 to-indigo-500",
    emoji: "☕",
  },
  {
    id: "residence-canteen",
    name: "Residence Hall Canteen",
    location: "Student Residence, Level 1",
    description: "Late-night dinners and supper for students living on campus.",
    hours: EVERY_DAY("11:00", "23:30"),
    hoursNote: "Open until 1:00 AM during exam weeks",
    paymentMethods: ["Cash", "DuitNow QR", "Touch 'n Go"],
    seats: 200,
    accent: "from-violet-400 to-fuchsia-500",
    emoji: "🌙",
  },
  {
    id: "block-d-foodcourt",
    name: "Block D Food Court",
    location: "Level 2, Block D",
    description: "Quick lunches between lectures: noodles, chicken rice and a vegetarian stall.",
    hours: MON_SAT("08:00", "17:00"),
    hoursNote: "Closed during semester break",
    paymentMethods: ["Cash", "Campus card", "DuitNow QR"],
    seats: 260,
    accent: "from-emerald-400 to-teal-500",
    emoji: "🍜",
  },
  {
    id: "library-kiosk",
    name: "Library Corner Kiosk",
    location: "Library entrance",
    description: "Grab-and-go snacks, buns and drinks. No seating, but quick.",
    hours: MON_SAT("08:30", "21:00", ["10:00", "18:00"]),
    paymentMethods: ["DuitNow QR", "Touch 'n Go"],
    accent: "from-amber-400 to-yellow-500",
    emoji: "🥐",
  },
];

export const stalls: Stall[] = [
  { id: "cc-malay", canteenId: "central-canteen", name: "Selera Kampung", cuisine: "Malay" },
  { id: "cc-chinese", canteenId: "central-canteen", name: "Ah Seng Economy Rice", cuisine: "Chinese" },
  { id: "cc-western", canteenId: "central-canteen", name: "Grill Box", cuisine: "Western" },
  { id: "cc-drinks", canteenId: "central-canteen", name: "Teh Tarik Corner", cuisine: "Drinks" },
  { id: "lc-cafe", canteenId: "lakeside-cafe", name: "Lakeside Coffee Bar", cuisine: "Café" },
  { id: "lc-bakery", canteenId: "lakeside-cafe", name: "Crumbs Bakery", cuisine: "Bakery" },
  { id: "rc-mamak", canteenId: "residence-canteen", name: "Mamak 24", cuisine: "Mamak" },
  { id: "rc-korean", canteenId: "residence-canteen", name: "Seoul Bites", cuisine: "Korean" },
  { id: "rc-dessert", canteenId: "residence-canteen", name: "Sweet Spot", cuisine: "Dessert" },
  { id: "bd-noodle", canteenId: "block-d-foodcourt", name: "Noodle House", cuisine: "Chinese" },
  { id: "bd-chicken", canteenId: "block-d-foodcourt", name: "Hainan Chicken Rice", cuisine: "Chinese" },
  { id: "bd-veg", canteenId: "block-d-foodcourt", name: "Green Leaf Vegetarian", cuisine: "Vegetarian" },
  { id: "lk-kiosk", canteenId: "library-kiosk", name: "Corner Kiosk", cuisine: "Snacks" },
];

type DishInput = {
  name: string;
  price: number;
  category: DishCategory;
  emoji: string;
  description: string;
  tags?: DishTag[];
  ingredients?: string[];
  priceHistory?: { date: string; price: number }[];
  soldOut?: boolean;
};

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function menu(stallId: string, items: DishInput[]): Dish[] {
  const stall = stalls.find((s) => s.id === stallId);
  if (!stall) throw new Error(`Unknown stall ${stallId}`);
  return items.map((item) => ({
    id: `${stallId}-${slug(item.name)}`,
    stallId,
    canteenId: stall.canteenId,
    tags: [],
    ...item,
  }));
}

export const dishes: Dish[] = [
  ...menu("cc-malay", [
    {
      name: "Nasi Lemak Ayam Goreng",
      price: 8.5,
      category: "Rice",
      emoji: "🍛",
      description: "Coconut rice with fried chicken, sambal, egg, anchovies and peanuts.",
      tags: ["halal", "spicy", "contains-nuts"],
      ingredients: ["Coconut rice", "Fried chicken", "Sambal", "Boiled egg", "Anchovies", "Peanuts", "Cucumber"],
      priceHistory: [
        { date: "2026-02-01", price: 7.5 },
        { date: "2026-09-01", price: 8.0 },
      ],
    },
    {
      name: "Nasi Goreng Kampung",
      price: 7.0,
      category: "Rice",
      emoji: "🍳",
      description: "Village-style fried rice with anchovies, kangkung and a fried egg.",
      tags: ["halal", "spicy"],
    },
    {
      name: "Mee Rebus",
      price: 6.5,
      category: "Noodles",
      emoji: "🍜",
      description: "Yellow noodles in a thick, sweet potato gravy with lime and green chilli.",
      tags: ["halal"],
    },
    {
      name: "Ayam Masak Merah Set",
      price: 9.0,
      category: "Rice",
      emoji: "🍗",
      description: "Chicken in tomato chilli sauce with rice and two vegetables.",
      tags: ["halal", "spicy"],
    },
    {
      name: "Sup Ayam",
      price: 6.0,
      category: "Soup",
      emoji: "🍲",
      description: "Clear chicken soup with potato and carrot, served with rice.",
      tags: ["halal"],
    },
  ]),
  ...menu("cc-chinese", [
    {
      name: "Economy Rice (2 Veg + 1 Meat)",
      price: 7.5,
      category: "Rice",
      emoji: "🍱",
      description: "Pick any two vegetables and one meat from the counter.",
      priceHistory: [{ date: "2026-03-01", price: 7.0 }],
    },
    {
      name: "Sweet & Sour Pork Rice",
      price: 9.5,
      category: "Rice",
      emoji: "🍖",
      description: "Crispy pork in sweet and sour sauce with steamed rice.",
    },
    {
      name: "Steamed Fish Rice",
      price: 11.0,
      category: "Rice",
      emoji: "🐟",
      description: "Steamed fish fillet with ginger soy, rice and vegetables.",
      tags: ["seafood"],
    },
    {
      name: "Braised Tofu Rice",
      price: 6.5,
      category: "Rice",
      emoji: "🍚",
      description: "Soft tofu braised with mushroom and soy, served with rice.",
      tags: ["vegetarian"],
    },
  ]),
  ...menu("cc-western", [
    {
      name: "Chicken Chop",
      price: 13.0,
      category: "Western",
      emoji: "🍗",
      description: "Grilled chicken chop with black pepper sauce, fries and coleslaw.",
      tags: ["halal"],
      ingredients: ["Chicken thigh", "Black pepper sauce", "Fries", "Coleslaw", "Baked beans"],
      priceHistory: [{ date: "2026-01-15", price: 12.0 }],
    },
    {
      name: "Fish & Chips",
      price: 14.0,
      category: "Western",
      emoji: "🐟",
      description: "Battered dory with fries, tartar sauce and salad.",
      tags: ["halal", "seafood"],
    },
    {
      name: "Spaghetti Bolognese",
      price: 11.5,
      category: "Western",
      emoji: "🍝",
      description: "Beef bolognese sauce on spaghetti with parmesan.",
      tags: ["halal"],
    },
    {
      name: "Mushroom Soup & Garlic Bread",
      price: 7.5,
      category: "Soup",
      emoji: "🥣",
      description: "Creamy mushroom soup with two slices of garlic bread.",
      tags: ["halal", "vegetarian"],
    },
    {
      name: "Beef Burger",
      price: 12.5,
      category: "Western",
      emoji: "🍔",
      description: "Beef patty, cheese, lettuce and tomato with fries.",
      tags: ["halal", "new"],
    },
  ]),
  ...menu("cc-drinks", [
    {
      name: "Teh Tarik",
      price: 2.8,
      category: "Drinks",
      emoji: "🧋",
      description: "Pulled milk tea, hot or iced.",
      tags: ["halal", "vegetarian"],
      ingredients: ["Black tea", "Condensed milk", "Evaporated milk", "Sugar"],
    },
    {
      name: "Milo Ais",
      price: 3.5,
      category: "Drinks",
      emoji: "🥤",
      description: "Iced chocolate malt drink.",
      tags: ["halal", "vegetarian"],
    },
    {
      name: "Sirap Bandung",
      price: 3.0,
      category: "Drinks",
      emoji: "🌸",
      description: "Rose syrup with milk, served iced.",
      tags: ["halal", "vegetarian"],
    },
    {
      name: "Fresh Lime Juice",
      price: 4.0,
      category: "Drinks",
      emoji: "🍋",
      description: "Freshly squeezed lime with sour plum.",
      tags: ["halal", "vegetarian"],
    },
  ]),
  ...menu("lc-cafe", [
    {
      name: "Iced Latte",
      price: 9.0,
      category: "Drinks",
      emoji: "☕",
      description: "Double shot espresso with fresh milk over ice.",
      tags: ["vegetarian"],
      priceHistory: [{ date: "2026-05-01", price: 8.0 }],
    },
    {
      name: "Americano",
      price: 7.0,
      category: "Drinks",
      emoji: "☕",
      description: "Espresso topped with hot water.",
      tags: ["vegetarian"],
    },
    {
      name: "Matcha Latte",
      price: 10.5,
      category: "Drinks",
      emoji: "🍵",
      description: "Japanese matcha whisked with milk.",
      tags: ["vegetarian", "new"],
    },
    {
      name: "Kaya Butter Toast Set",
      price: 6.5,
      category: "Bread & Snacks",
      emoji: "🍞",
      description: "Toast with kaya and butter, two soft-boiled eggs and a drink.",
      tags: ["halal", "vegetarian"],
      ingredients: ["White bread", "Kaya (coconut jam)", "Butter", "Eggs", "Soy sauce", "White pepper"],
    },
  ]),
  ...menu("lc-bakery", [
    {
      name: "Chicken Pie",
      price: 5.5,
      category: "Bread & Snacks",
      emoji: "🥧",
      description: "Flaky pastry filled with creamy chicken and vegetables.",
      tags: ["halal"],
    },
    {
      name: "Butter Croissant",
      price: 4.5,
      category: "Bread & Snacks",
      emoji: "🥐",
      description: "Freshly baked every morning.",
      tags: ["vegetarian"],
      soldOut: true,
    },
    {
      name: "Burnt Cheesecake Slice",
      price: 9.5,
      category: "Dessert",
      emoji: "🍰",
      description: "Basque-style burnt cheesecake.",
      tags: ["vegetarian"],
    },
  ]),
  ...menu("rc-mamak", [
    {
      name: "Roti Canai",
      price: 2.0,
      category: "Bread & Snacks",
      emoji: "🫓",
      description: "Flaky flatbread with dhal and fish curry.",
      tags: ["halal", "vegetarian"],
      ingredients: ["Flour", "Ghee", "Egg", "Dhal curry", "Fish curry"],
    },
    {
      name: "Maggi Goreng",
      price: 7.0,
      category: "Noodles",
      emoji: "🍜",
      description: "Stir-fried instant noodles with egg, vegetables and chilli.",
      tags: ["halal", "spicy"],
    },
    {
      name: "Nasi Kandar",
      price: 10.0,
      category: "Rice",
      emoji: "🍛",
      description: "Rice flooded with mixed curries, fried chicken and vegetables.",
      tags: ["halal", "spicy"],
    },
    {
      name: "Roti Telur Bawang",
      price: 3.5,
      category: "Bread & Snacks",
      emoji: "🫓",
      description: "Roti with egg and onion.",
      tags: ["halal"],
    },
    {
      name: "Mee Goreng Mamak",
      price: 7.5,
      category: "Noodles",
      emoji: "🍝",
      description: "Spicy fried yellow noodles with tofu, potato and squid.",
      tags: ["halal", "spicy", "seafood"],
    },
  ]),
  ...menu("rc-korean", [
    {
      name: "Bibimbap",
      price: 13.5,
      category: "Rice",
      emoji: "🥗",
      description: "Rice bowl with marinated beef, vegetables, egg and gochujang.",
      tags: ["halal", "spicy"],
    },
    {
      name: "Kimchi Fried Rice",
      price: 11.0,
      category: "Rice",
      emoji: "🍳",
      description: "Fried rice with kimchi and a sunny-side-up egg.",
      tags: ["halal", "spicy"],
    },
    {
      name: "Tteokbokki",
      price: 9.0,
      category: "Bread & Snacks",
      emoji: "🌶️",
      description: "Chewy rice cakes in sweet and spicy sauce with fish cake.",
      tags: ["halal", "spicy", "seafood", "new"],
    },
  ]),
  ...menu("rc-dessert", [
    {
      name: "ABC (Ais Batu Campur)",
      price: 5.0,
      category: "Dessert",
      emoji: "🍧",
      description: "Shaved ice with red beans, corn, jelly, syrup and evaporated milk.",
      tags: ["halal", "vegetarian"],
    },
    {
      name: "Cendol",
      price: 4.5,
      category: "Dessert",
      emoji: "🍨",
      description: "Pandan jelly, coconut milk and gula melaka over shaved ice.",
      tags: ["halal", "vegetarian"],
    },
    {
      name: "Mango Sago",
      price: 6.5,
      category: "Dessert",
      emoji: "🥭",
      description: "Chilled mango cream with sago pearls and pomelo.",
      tags: ["vegetarian"],
    },
  ]),
  ...menu("bd-noodle", [
    {
      name: "Wantan Mee",
      price: 7.5,
      category: "Noodles",
      emoji: "🍜",
      description: "Springy egg noodles with char siu, wantan and choy sum.",
    },
    {
      name: "Pan Mee Soup",
      price: 8.0,
      category: "Noodles",
      emoji: "🍲",
      description: "Hand-torn noodles in anchovy broth with minced meat and mushrooms.",
      tags: ["seafood"],
    },
    {
      name: "Chilli Pan Mee",
      price: 9.0,
      category: "Noodles",
      emoji: "🌶️",
      description: "Dry pan mee with chilli flakes, poached egg and crispy anchovies.",
      tags: ["spicy", "seafood"],
    },
    {
      name: "Curry Laksa",
      price: 9.5,
      category: "Noodles",
      emoji: "🍜",
      description: "Coconut curry noodle soup with tofu puffs, prawns and cockles.",
      tags: ["spicy", "seafood"],
      ingredients: ["Yellow noodles", "Bee hoon", "Curry coconut broth", "Tofu puffs", "Prawns", "Cockles", "Bean sprouts"],
    },
  ]),
  ...menu("bd-chicken", [
    {
      name: "Roasted Chicken Rice",
      price: 8.0,
      category: "Rice",
      emoji: "🍗",
      description: "Roasted chicken with fragrant rice, chilli and ginger sauce.",
      tags: ["halal"],
      priceHistory: [
        { date: "2026-01-01", price: 7.0 },
        { date: "2026-07-01", price: 7.5 },
      ],
    },
    {
      name: "Steamed Chicken Rice",
      price: 8.0,
      category: "Rice",
      emoji: "🍚",
      description: "Hainanese steamed chicken with oily rice and soup.",
      tags: ["halal"],
    },
    {
      name: "Chicken Rice + Egg Combo",
      price: 9.5,
      category: "Rice",
      emoji: "🥚",
      description: "Chicken rice with a braised egg and bean sprouts.",
      tags: ["halal"],
    },
  ]),
  ...menu("bd-veg", [
    {
      name: "Vegetarian Economy Rice",
      price: 6.5,
      category: "Rice",
      emoji: "🥬",
      description: "Rice with three vegetable dishes of your choice.",
      tags: ["vegetarian"],
    },
    {
      name: "Vegetarian Curry Mee",
      price: 7.5,
      category: "Noodles",
      emoji: "🍜",
      description: "Curry noodles with mock meat, tofu and long beans.",
      tags: ["vegetarian", "spicy"],
    },
    {
      name: "Lei Cha (Thunder Tea Rice)",
      price: 9.0,
      category: "Rice",
      emoji: "🍵",
      description: "Brown rice with chopped greens, peanuts and herbal tea soup.",
      tags: ["vegetarian", "contains-nuts"],
    },
  ]),
  ...menu("lk-kiosk", [
    {
      name: "Curry Puff",
      price: 1.8,
      category: "Bread & Snacks",
      emoji: "🥟",
      description: "Spiced potato and chicken in a crispy pastry.",
      tags: ["halal", "spicy"],
    },
    {
      name: "Kaya Bun",
      price: 2.5,
      category: "Bread & Snacks",
      emoji: "🍞",
      description: "Soft bun filled with kaya.",
      tags: ["halal", "vegetarian"],
    },
    {
      name: "Onigiri (Tuna Mayo)",
      price: 4.5,
      category: "Rice",
      emoji: "🍙",
      description: "Rice ball with tuna mayo, wrapped in seaweed.",
      tags: ["halal", "seafood"],
    },
    {
      name: "Bottled Water",
      price: 1.5,
      category: "Drinks",
      emoji: "💧",
      description: "500 ml mineral water.",
      tags: ["halal", "vegetarian"],
    },
    {
      name: "Soy Bean Milk",
      price: 2.5,
      category: "Drinks",
      emoji: "🥛",
      description: "Fresh soy milk, less sweet.",
      tags: ["halal", "vegetarian"],
    },
  ]),
];
