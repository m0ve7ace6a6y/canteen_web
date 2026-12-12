// DUMMY MENUS. Made-up dishes and prices, picked by each stall's cuisine so
// the site looks realistic while the real menus are being collected.
// Replace with real data stall by stall.

import type { Dish, DishCategory, DishTag } from "@/lib/types";

type Item = {
  name: string;
  price: number;
  category: DishCategory;
  emoji: string;
  description: string;
  tags?: DishTag[];
  ingredients?: string[];
};

const H: DishTag[] = ["halal"];
const HS: DishTag[] = ["halal", "spicy"];
const V: DishTag[] = ["vegetarian"];
const HV: DishTag[] = ["halal", "vegetarian"];

const MENUS: Record<string, Item[]> = {
  "middle-east": [
    { name: "Chicken Shawarma Wrap", price: 12.9, category: "Bread & Snacks", emoji: "🌯", description: "Grilled chicken, garlic sauce and pickles in flatbread.", tags: H },
    { name: "Lamb Mandi Rice", price: 22.9, category: "Rice", emoji: "🍖", description: "Slow-cooked lamb on fragrant mandi rice.", tags: H },
    { name: "Hummus with Pita", price: 9.9, category: "Bread & Snacks", emoji: "🫓", description: "Chickpea dip with olive oil and warm pita.", tags: HV },
    { name: "Falafel Plate", price: 11.9, category: "Bread & Snacks", emoji: "🧆", description: "Crispy falafel with salad and tahini.", tags: HV },
  ],
  asian: [
    { name: "Nasi Goreng Kampung", price: 9.5, category: "Rice", emoji: "🍳", description: "Village-style fried rice with anchovies and egg.", tags: HS },
    { name: "Tom Yum Noodle Soup", price: 11.0, category: "Noodles", emoji: "🍜", description: "Hot and sour noodle soup with seafood.", tags: ["halal", "spicy", "seafood"] },
    { name: "Chicken Katsu Rice", price: 12.5, category: "Rice", emoji: "🍱", description: "Breaded chicken cutlet with curry sauce.", tags: H },
    { name: "Iced Lemon Tea", price: 4.0, category: "Drinks", emoji: "🍋", description: "Freshly brewed tea with lemon.", tags: HV },
  ],
  "central-asian": [
    { name: "Plov", price: 16.9, category: "Rice", emoji: "🍚", description: "Rice cooked with lamb, carrots and spices.", tags: H, ingredients: ["Rice", "Lamb", "Carrot", "Onion", "Cumin", "Garlic"] },
    { name: "Lagman", price: 15.9, category: "Noodles", emoji: "🍜", description: "Hand-pulled noodles with beef and vegetables.", tags: H },
    { name: "Manti", price: 14.9, category: "Bread & Snacks", emoji: "🥟", description: "Steamed dumplings filled with minced lamb.", tags: H },
    { name: "Samsa", price: 6.9, category: "Bread & Snacks", emoji: "🥐", description: "Baked pastry with meat and onion.", tags: H },
  ],
  poke: [
    { name: "Salmon Poke Bowl", price: 18.9, category: "Rice", emoji: "🥗", description: "Fresh salmon, sushi rice, edamame and avocado.", tags: ["seafood"] },
    { name: "Teriyaki Chicken Bowl", price: 14.9, category: "Rice", emoji: "🍗", description: "Teriyaki chicken with rice and salad.", tags: ["halal"] },
    { name: "Tofu Veggie Bowl", price: 12.9, category: "Rice", emoji: "🥬", description: "Marinated tofu with seasonal vegetables.", tags: V },
  ],
  bakery: [
    { name: "Butter Croissant", price: 5.5, category: "Bread & Snacks", emoji: "🥐", description: "Baked fresh every morning.", tags: V },
    { name: "Chicken Floss Bun", price: 4.5, category: "Bread & Snacks", emoji: "🍞", description: "Soft bun topped with chicken floss.", tags: H },
    { name: "Chocolate Muffin", price: 5.0, category: "Dessert", emoji: "🧁", description: "Moist muffin with chocolate chips.", tags: V },
    { name: "Egg Tart", price: 3.5, category: "Dessert", emoji: "🥧", description: "Flaky tart with smooth egg custard.", tags: V },
  ],
  convenience: [
    { name: "Onigiri (Tuna Mayo)", price: 5.2, category: "Rice", emoji: "🍙", description: "Rice ball with tuna mayo.", tags: ["halal", "seafood"] },
    { name: "Sandwich (Egg Mayo)", price: 6.5, category: "Bread & Snacks", emoji: "🥪", description: "Ready-to-eat egg mayo sandwich.", tags: HV },
    { name: "Bottled Water", price: 1.8, category: "Drinks", emoji: "💧", description: "500 ml mineral water.", tags: HV },
    { name: "Instant Cup Noodles", price: 3.9, category: "Noodles", emoji: "🍜", description: "Hot water available at the counter.", tags: H },
  ],
  kopitiam: [
    { name: "Nasi Lemak Ayam Goreng", price: 10.9, category: "Rice", emoji: "🍛", description: "Coconut rice, fried chicken, sambal, egg and peanuts.", tags: ["halal", "spicy", "contains-nuts"], ingredients: ["Coconut rice", "Fried chicken", "Sambal", "Egg", "Anchovies", "Peanuts", "Cucumber"] },
    { name: "Kaya Butter Toast Set", price: 7.5, category: "Bread & Snacks", emoji: "🍞", description: "Kaya toast, two soft-boiled eggs and a drink.", tags: HV },
    { name: "Curry Mee", price: 11.5, category: "Noodles", emoji: "🍜", description: "Noodles in coconut curry with tofu puffs.", tags: HS },
    { name: "Teh Tarik", price: 3.5, category: "Drinks", emoji: "🧋", description: "Pulled milk tea, hot or iced.", tags: HV },
  ],
  chinese: [
    { name: "Kung Pao Chicken Rice", price: 11.0, category: "Rice", emoji: "🍗", description: "Wok-fried chicken with dried chilli and peanuts.", tags: ["spicy", "contains-nuts"] },
    { name: "Sweet & Sour Pork Rice", price: 11.5, category: "Rice", emoji: "🍖", description: "Crispy pork in sweet and sour sauce." },
    { name: "Mapo Tofu Rice", price: 9.5, category: "Rice", emoji: "🌶️", description: "Silky tofu in spicy bean sauce.", tags: ["spicy"] },
    { name: "Hot & Sour Soup", price: 6.5, category: "Soup", emoji: "🍲", description: "Tofu, mushroom and egg in tangy broth.", tags: ["spicy"] },
  ],
  thai: [
    { name: "Taro Ball Shaved Ice", price: 9.9, category: "Dessert", emoji: "🍧", description: "Shaved ice with chewy taro and sweet potato balls.", tags: V },
    { name: "Pad Kra Pao Chicken", price: 12.9, category: "Rice", emoji: "🍳", description: "Basil chicken stir-fry with rice and fried egg.", tags: HS },
    { name: "Tom Yum Kung", price: 14.9, category: "Soup", emoji: "🍲", description: "Spicy and sour prawn soup.", tags: ["halal", "spicy", "seafood"] },
    { name: "Thai Milk Tea", price: 6.5, category: "Drinks", emoji: "🧋", description: "Sweet orange Thai tea with milk.", tags: HV },
  ],
  "fruit-snacks": [
    { name: "Fresh Fruit Cup", price: 5.0, category: "Dessert", emoji: "🍉", description: "Cut watermelon, papaya and pineapple.", tags: HV },
    { name: "Curry Puff", price: 2.0, category: "Bread & Snacks", emoji: "🥟", description: "Spiced potato and chicken in crispy pastry.", tags: HS },
    { name: "Fresh Orange Juice", price: 6.0, category: "Drinks", emoji: "🍊", description: "Freshly squeezed, no sugar added.", tags: HV },
  ],
  "milk-tea": [
    { name: "Brown Sugar Boba Milk", price: 9.9, category: "Drinks", emoji: "🧋", description: "Fresh milk with brown sugar pearls.", tags: V },
    { name: "Jasmine Green Milk Tea", price: 7.9, category: "Drinks", emoji: "🍵", description: "Fragrant jasmine tea with milk.", tags: V },
    { name: "Vanilla Soft Serve", price: 3.5, category: "Dessert", emoji: "🍦", description: "Classic soft serve cone.", tags: V },
  ],
  "mix-rice": [
    { name: "Mixed Rice (2 Veg + 1 Meat)", price: 8.0, category: "Rice", emoji: "🍱", description: "Pick two vegetables and one meat at the counter." },
    { name: "Mixed Rice (3 Veg)", price: 6.5, category: "Rice", emoji: "🥬", description: "Three vegetable dishes with rice.", tags: V },
    { name: "Braised Egg & Tofu Rice", price: 7.0, category: "Rice", emoji: "🥚", description: "Soy-braised egg and tofu over rice." },
  ],
  sichuan: [
    { name: "Dan Dan Noodles", price: 10.5, category: "Noodles", emoji: "🍜", description: "Noodles with spicy sesame sauce and minced meat.", tags: ["spicy", "contains-nuts"] },
    { name: "Boiled Fish in Chilli Oil", price: 16.9, category: "Rice", emoji: "🐟", description: "Fish slices in numbing Sichuan chilli broth.", tags: ["spicy", "seafood"] },
    { name: "BBQ Skewers (5 pcs)", price: 12.0, category: "Bread & Snacks", emoji: "🍢", description: "Supper-time grilled skewers with cumin and chilli.", tags: ["spicy"] },
  ],
  "chicken-rice": [
    { name: "Roasted Chicken Rice", price: 9.0, category: "Rice", emoji: "🍗", description: "Roasted chicken with fragrant rice and chilli.", tags: H },
    { name: "Steamed Chicken Rice", price: 9.0, category: "Rice", emoji: "🍚", description: "Hainanese steamed chicken with oily rice.", tags: H },
    { name: "Wantan Mee", price: 8.5, category: "Noodles", emoji: "🍜", description: "Egg noodles with char siu and wantan." },
  ],
  lanzhou: [
    { name: "Lanzhou Beef Noodle Soup", price: 13.9, category: "Noodles", emoji: "🍜", description: "Hand-pulled noodles in clear beef broth.", tags: H, ingredients: ["Hand-pulled noodles", "Beef", "Radish", "Coriander", "Chilli oil"] },
    { name: "Stir-fried Mee Tarik", price: 13.9, category: "Noodles", emoji: "🥢", description: "Pulled noodles wok-fried with beef and peppers.", tags: HS },
    { name: "Beef Dumplings (10 pcs)", price: 11.9, category: "Bread & Snacks", emoji: "🥟", description: "Boiled dumplings with chilli vinegar.", tags: H },
  ],
  nyonya: [
    { name: "Nyonya Laksa", price: 12.5, category: "Noodles", emoji: "🍜", description: "Rich coconut laksa with prawns and tofu puffs.", tags: ["halal", "spicy", "seafood"] },
    { name: "Ayam Pongteh Rice", price: 12.9, category: "Rice", emoji: "🍗", description: "Braised chicken with potato in fermented soybean sauce.", tags: H },
    { name: "Cendol", price: 5.5, category: "Dessert", emoji: "🍨", description: "Pandan jelly, coconut milk and gula melaka.", tags: HV },
  ],
  breakfast: [
    { name: "Big Breakfast", price: 16.9, category: "Western", emoji: "🍳", description: "Eggs, chicken sausage, hash brown, beans and toast.", tags: H },
    { name: "Pancakes with Maple Syrup", price: 11.9, category: "Dessert", emoji: "🥞", description: "Three fluffy pancakes with butter and syrup.", tags: V },
    { name: "Iced Americano", price: 6.5, category: "Drinks", emoji: "☕", description: "Double shot espresso over ice.", tags: V },
  ],
  korean: [
    { name: "Bibimbap", price: 14.9, category: "Rice", emoji: "🥗", description: "Rice bowl with beef, vegetables, egg and gochujang.", tags: HS },
    { name: "Kimchi Fried Rice", price: 12.9, category: "Rice", emoji: "🍳", description: "Fried rice with kimchi and fried egg.", tags: HS },
    { name: "Tteokbokki", price: 10.9, category: "Bread & Snacks", emoji: "🌶️", description: "Rice cakes in sweet and spicy sauce.", tags: HS },
    { name: "Ramyeon", price: 11.9, category: "Noodles", emoji: "🍜", description: "Spicy Korean noodle soup with egg.", tags: HS },
  ],
  noodles: [
    { name: "Pan Mee Soup", price: 9.5, category: "Noodles", emoji: "🍲", description: "Hand-torn noodles in anchovy broth.", tags: ["seafood"] },
    { name: "Chilli Pan Mee", price: 10.5, category: "Noodles", emoji: "🌶️", description: "Dry pan mee with chilli flakes and poached egg.", tags: ["spicy", "seafood"] },
    { name: "Zha Jiang Mian", price: 10.0, category: "Noodles", emoji: "🍝", description: "Noodles with savoury fried bean sauce." },
  ],
  western: [
    { name: "Chicken Chop", price: 15.9, category: "Western", emoji: "🍗", description: "Grilled chicken chop, black pepper sauce, fries and coleslaw.", tags: H },
    { name: "Fish & Chips", price: 16.9, category: "Western", emoji: "🐟", description: "Battered fish with fries and tartar sauce.", tags: ["halal", "seafood"] },
    { name: "Spaghetti Carbonara", price: 13.9, category: "Western", emoji: "🍝", description: "Creamy spaghetti with chicken ham.", tags: H },
    { name: "Mushroom Soup", price: 7.5, category: "Soup", emoji: "🥣", description: "Creamy mushroom soup with garlic bread.", tags: HV },
  ],
  "hk-cafe": [
    { name: "Pineapple Bun with Butter", price: 6.5, category: "Bread & Snacks", emoji: "🍞", description: "Warm bo lo bao with a thick slice of butter.", tags: V },
    { name: "Baked Pork Chop Rice", price: 16.9, category: "Rice", emoji: "🍖", description: "Pork chop baked with tomato sauce and cheese." },
    { name: "HK Milk Tea", price: 6.0, category: "Drinks", emoji: "🧋", description: "Silky stocking milk tea, hot or iced.", tags: V },
    { name: "Macaroni Soup with Ham", price: 9.9, category: "Soup", emoji: "🍲", description: "Classic cha chaan teng breakfast." },
  ],
  mala: [
    { name: "Mala Xiang Guo (Small)", price: 18.0, category: "Rice", emoji: "🌶️", description: "Pick your ingredients, stir-fried in mala sauce. Priced by weight.", tags: ["spicy"] },
    { name: "Mala Xiang Guo (Large)", price: 28.0, category: "Rice", emoji: "🍲", description: "Bigger bowl for sharing. Priced by weight.", tags: ["spicy"] },
    { name: "Steamed Rice", price: 1.5, category: "Rice", emoji: "🍚", description: "Plain white rice.", tags: HV },
  ],
  "muslim-chinese": [
    { name: "Kung Pao Chicken Rice", price: 12.9, category: "Rice", emoji: "🍗", description: "Halal kung pao chicken with peanuts.", tags: ["halal", "spicy", "contains-nuts"] },
    { name: "Beef Fried Rice", price: 12.9, category: "Rice", emoji: "🍳", description: "Wok-fried rice with beef and egg.", tags: H },
    { name: "Tomato Egg Rice", price: 9.9, category: "Rice", emoji: "🍅", description: "Home-style tomato and egg stir-fry.", tags: HV },
  ],
  japanese: [
    { name: "Teppanyaki Chicken Rice", price: 13.9, category: "Rice", emoji: "🍗", description: "Hot plate chicken with teriyaki sauce and egg.", tags: H },
    { name: "Teppanyaki Beef Rice", price: 16.9, category: "Rice", emoji: "🥩", description: "Sizzling beef slices with onion and rice.", tags: H },
    { name: "Teppanyaki Salmon Rice", price: 18.9, category: "Rice", emoji: "🐟", description: "Salmon fillet on a hot plate.", tags: ["halal", "seafood"] },
  ],
  cafe: [
    { name: "Café Latte", price: 11.0, category: "Drinks", emoji: "☕", description: "Espresso with steamed milk.", tags: V },
    { name: "Chicken Carbonara", price: 18.9, category: "Western", emoji: "🍝", description: "Creamy pasta with grilled chicken.", tags: H },
    { name: "Basque Cheesecake", price: 13.9, category: "Dessert", emoji: "🍰", description: "Burnt cheesecake slice.", tags: V },
    { name: "Fries Basket", price: 9.9, category: "Bread & Snacks", emoji: "🍟", description: "Shoestring fries with dip.", tags: HV },
  ],
  coffee: [
    { name: "Iced Latte", price: 10.9, category: "Drinks", emoji: "🧊", description: "Espresso and cold milk over ice.", tags: V },
    { name: "Americano", price: 8.9, category: "Drinks", emoji: "☕", description: "Espresso topped with hot water.", tags: V },
    { name: "Coconut Latte", price: 12.9, category: "Drinks", emoji: "🥥", description: "Latte with creamy coconut milk.", tags: V },
    { name: "Chicken Croissant", price: 9.9, category: "Bread & Snacks", emoji: "🥐", description: "Croissant with chicken ham and cheese.", tags: H },
  ],
  "chinese-restaurant": [
    { name: "Set Lunch (Rice + 2 Dishes)", price: 18.0, category: "Rice", emoji: "🍱", description: "Daily set with soup, rice and two dishes." },
    { name: "Steamed Fish with Ginger", price: 38.0, category: "Rice", emoji: "🐟", description: "Whole fish steamed with ginger and soy.", tags: ["seafood"] },
    { name: "Yang Chow Fried Rice", price: 15.0, category: "Rice", emoji: "🍳", description: "Fried rice with shrimp, char siu and egg.", tags: ["seafood"] },
    { name: "Hot & Sour Soup", price: 12.0, category: "Soup", emoji: "🍲", description: "Serves two.", tags: ["spicy"] },
  ],
};

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Dummy dishes for one stall. Prices vary a little between stalls with the same menu. */
export function dummyMenu(stallId: string, canteenId: string, menu: string): Dish[] {
  const items = MENUS[menu];
  if (!items) throw new Error(`Unknown dummy menu "${menu}"`);
  const shift = ([...stallId].reduce((a, c) => a + c.charCodeAt(0), 0) % 5) * 0.5 - 1; // -1.0 … +1.0
  return items.map((item) => ({
    ...item,
    id: `${stallId}-${slug(item.name)}`,
    stallId,
    canteenId,
    tags: item.tags ?? [],
    price: Math.max(1, Math.round((item.price + (item.price > 5 ? shift : 0)) * 10) / 10),
  }));
}
