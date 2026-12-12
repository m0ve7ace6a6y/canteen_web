// Canteens (blocks) and stalls come from the official "Cafeteria Operation
// Hour" table. Dishes are still DUMMY DATA (see dummyMenus.ts) until the
// full menu dataset is collected.

import type { Canteen, Dish, Interval, Stall, WeeklyHours } from "@/lib/types";
import { dummyMenu } from "./dummyMenus";

// ---------- hour helpers ----------

const iv = (open: string, close: string): Interval => ({ open, close });

/** Same hours every day. */
const daily = (...ivs: Interval[]): WeeklyHours => [ivs, ivs, ivs, ivs, ivs, ivs, ivs];

/** Mon–Fri and Sat–Sun hours. */
const weekdayWeekend = (weekday: Interval[], weekend: Interval[]): WeeklyHours => [
  weekend,
  weekday,
  weekday,
  weekday,
  weekday,
  weekday,
  weekend,
];

/** Close on an off day (0 = Sunday, 6 = Saturday). */
const offOn = (hours: WeeklyHours, day: number): WeeklyHours =>
  hours.map((h, i) => (i === day ? [] : h)) as WeeklyHours;

const SAT = 6;
const SUN = 0;

/** "14/02/26" → "2026-02-14" */
const d = (dmy: string) => {
  const [dd, mm, yy] = dmy.split("/");
  return `20${yy}-${mm}-${dd}`;
};
const closed = (from: string, to = from) => [{ from: d(from), to: d(to) }];

// ---------- canteens (blocks) ----------

export const canteens: Canteen[] = [
  {
    id: "b1",
    name: "Block B1",
    location: "B1, ground floor",
    description: "Middle Eastern, Central Asian and Asian restaurants, poke bowls and a bakery.",
    descriptionI18n: { zh: "中东餐、中亚餐、亚洲餐、夏威夷盖饭和烘焙店。" },
    accent: "from-sky-400 to-indigo-500",
    emoji: "🥙",
  },
  {
    id: "d6",
    name: "Block D6",
    location: "D6, ground floor, level 1 and level 2",
    description: "The biggest food court: Chinese, Malaysian, Thai, Korean, Nyonya, HK café, milk tea and a convenience store.",
    descriptionI18n: { zh: "最大的美食广场：中餐、南洋、泰国、韩国、娘惹、港式茶餐厅、奶茶和便利店。" },
    accent: "from-orange-400 to-rose-500",
    emoji: "🍜",
  },
  {
    id: "ly3",
    name: "Block LY3",
    location: "LY3, ground floor, level 1 and level 2",
    description: "Mala hotpot, Muslim Chinese, Japanese hot plate, Chinese cuisine, fruit and a mini market open late.",
    descriptionI18n: { zh: "麻辣香锅、穆斯林中餐、日式铁板烧、中餐、水果，以及营业到深夜的超市。" },
    accent: "from-emerald-400 to-teal-500",
    emoji: "🍲",
  },
  {
    id: "music-island",
    name: "Music Island",
    location: "Music Island, ground floor",
    description: "Lakefront café, open until midnight.",
    descriptionI18n: { zh: "湖边咖啡厅，营业到午夜。" },
    accent: "from-amber-400 to-orange-500",
    emoji: "☕",
  },
  {
    id: "a3",
    name: "Block A3",
    location: "A3, ground floor",
    description: "Coffee chain café.",
    descriptionI18n: { zh: "连锁咖啡店。" },
    accent: "from-yellow-400 to-amber-500",
    emoji: "🧋",
  },
  {
    id: "iaec",
    name: "International Academic Exchange Centre (IAEC)",
    nameI18n: { zh: "国际学术交流中心 (IAEC)" },
    location: "IAEC, ground floor and lower ground",
    description: "Coffee and a sit-down Chinese restaurant.",
    descriptionI18n: { zh: "咖啡店和中餐厅。" },
    accent: "from-stone-400 to-amber-600",
    emoji: "🏛️",
  },
];

// ---------- stalls ----------

type StallInput = Omit<Stall, "id" | "canteenId"> & { menu?: string };

function block(canteenId: string, list: StallInput[]): (Stall & { menu?: string })[] {
  return list.map((s) => ({ ...s, id: `${canteenId}-${s.lot.toLowerCase()}`, canteenId }));
}

const allStalls = [
  ...block("b1", [
    {
      lot: "G04", name: "Sapid", cuisine: "Middle East Cuisine", cuisineI18n: { zh: "中东餐馆" },
      hours: weekdayWeekend([iv("09:00", "21:00")], [iv("10:00", "21:00")]), menu: "middle-east",
    },
    {
      lot: "G05", name: "Restea", cuisine: "Asian Cuisine", cuisineI18n: { zh: "亚洲餐馆" },
      hours: weekdayWeekend([iv("10:00", "22:00")], [iv("10:00", "21:00")]), closures: closed("14/02/26", "15/02/26"), menu: "asian",
    },
    {
      lot: "G06", name: "Astana Restaurant", cuisine: "Central Asian Cuisine", cuisineI18n: { zh: "中亚餐" },
      hours: offOn(daily(iv("11:00", "22:00")), SAT), closures: closed("06/02/26", "08/02/26"), menu: "central-asian",
    },
    {
      lot: "G07", name: "Poke Bowl Rice", cuisine: "Poke Bowl", cuisineI18n: { zh: "夏威夷日式盖饭" },
      hours: offOn(daily(iv("10:00", "20:00")), SAT), closures: closed("13/02/26", "19/02/26"), menu: "poke",
    },
    {
      lot: "G08", name: "Zone U Bakery", cuisine: "Bakery Shop", cuisineI18n: { zh: "烘焙店" },
      hours: offOn(weekdayWeekend([iv("07:00", "19:00")], [iv("08:00", "19:00")]), SAT),
      hoursNote: "Sunday & public holidays: 8:00 AM – 7:00 PM",
      closures: closed("08/02/26", "22/02/26"), menu: "bakery",
    },
  ]),
  ...block("d6", [
    {
      lot: "G01", name: "Mynews.com", cuisine: "Convenience Store", cuisineI18n: { zh: "便利店" },
      hours: offOn(daily(iv("08:00", "22:00")), SUN), menu: "convenience",
    },
    {
      lot: "G02", name: "Let's Kopitiam", cuisine: "Malaysian Cuisine", cuisineI18n: { zh: "南洋咖啡" },
      hours: daily(iv("09:00", "21:00")), closures: closed("14/02/26", "21/02/26"), menu: "kopitiam",
    },
    {
      lot: "G03", name: "Under Tree 大树下", cuisine: "Chinese Cuisine", cuisineI18n: { zh: "中餐" },
      hours: offOn(daily(iv("10:00", "21:00")), SAT), closures: closed("21/01/26", "22/02/26"), menu: "chinese",
    },
    {
      lot: "G04", name: "Tuk Tuk Thai & Taro", cuisine: "Taro Ball Shaved Ice · Thai Cuisine", cuisineI18n: { zh: "芋圆冰 · 泰国餐" },
      hours: [
        [iv("10:30", "23:00")],
        [iv("10:30", "24:00")],
        [iv("10:30", "24:00")],
        [iv("10:30", "24:00")],
        [iv("10:30", "24:00")],
        [iv("10:30", "23:00")],
        [iv("10:30", "23:00")],
      ],
      closures: closed("17/02/26", "20/02/26"), menu: "thai",
    },
    {
      lot: "G05", name: "Express Delight House 夏一城", cuisine: "Fruits · Snacks & Beverages", cuisineI18n: { zh: "水果 · 小吃与饮料" },
      hours: daily(iv("06:00", "24:00")), menu: "fruit-snacks",
    },
    {
      lot: "101", name: "Momoyo", cuisine: "Milk Tea · Ice Cream", cuisineI18n: { zh: "奶茶店 · 雪糕" },
      hours: daily(iv("11:00", "22:00")), closures: closed("14/02/26", "21/02/26"), menu: "milk-tea",
    },
    {
      lot: "102", name: "Da Cheng Xiao Shi 大城小食", cuisine: "Chinese Mix Rice", cuisineI18n: { zh: "杂菜饭" },
      hours: daily(iv("07:00", "20:00")), closures: closed("13/02/26", "21/02/26"), menu: "mix-rice",
    },
    {
      lot: "103", name: "Shu Zhi Wei 蜀之味", cuisine: "Sichuan Cuisine · Chinese Noodles", cuisineI18n: { zh: "四川菜 · 中式面食" },
      hours: daily(iv("10:00", "20:00"), iv("21:00", "24:00")), hoursNote: "9:00 PM – 12:00 AM: BBQ supper (烧烤)",
      closures: closed("12/02/26", "22/02/26"), menu: "sichuan",
    },
    {
      lot: "104", name: "Restoran Blossom", cuisine: "Chicken Rice · Wantan Mee", cuisineI18n: { zh: "鸡饭 · 云吞面" },
      hours: daily(iv("09:00", "20:00")), closures: closed("12/02/26", "22/02/26"), menu: "chicken-rice",
    },
    {
      lot: "105", name: "Takwa Mee Tarik", cuisine: "Chinese Muslim Cuisine", cuisineI18n: { zh: "中国兰州拉面" },
      hours: daily(iv("10:30", "19:30")), closures: closed("01/02/26", "20/02/26"), menu: "lanzhou",
    },
    {
      lot: "201", name: "Uniq Arabura", cuisine: "Middle East / Asian Cuisine", cuisineI18n: { zh: "中东/亚洲美食" },
      hours: offOn(daily(iv("09:00", "21:00")), SUN),
      breakNote: "No closure. 16–18 Feb 2026: 10:00 AM – 9:00 PM; 19–21 Feb 2026: 12:00 PM – 11:00 PM",
      menu: "middle-east",
    },
    {
      lot: "202", name: "Nyonya Kitchen", cuisine: "Nyonya Cuisine", cuisineI18n: { zh: "娘惹美食" },
      hours: offOn(daily(iv("09:00", "21:00")), SUN), closures: closed("16/02/26", "19/02/26"), menu: "nyonya",
    },
    {
      lot: "203", name: "U&I", cuisine: "American Breakfast", cuisineI18n: { zh: "美式早餐" },
      hours: offOn(daily(iv("08:00", "19:00")), SUN), closures: closed("16/02/26", "18/02/26"), menu: "breakfast",
    },
    {
      lot: "204", name: "Five Fingers 五指山", cuisine: "Korean Cuisine", cuisineI18n: { zh: "韩国餐" },
      hours: daily(iv("10:00", "20:00")), closures: closed("16/02/26", "18/02/26"), menu: "korean",
    },
    {
      lot: "205", name: "Simple Delicious 回味面馆", cuisine: "Chinese Noodles", cuisineI18n: { zh: "中式面食" },
      hours: offOn(daily(iv("09:00", "20:00")), SAT), closures: closed("14/02/26", "22/02/26"), menu: "noodles",
    },
    {
      lot: "206", name: "Thumbs Up 大拇指", cuisine: "Asian / Western Cuisine", cuisineI18n: { zh: "亚洲美食 / 西餐" },
      hours: daily(iv("10:00", "20:00")), closures: closed("16/02/26", "18/02/26"), menu: "western",
    },
    {
      lot: "207", name: "Little Cloud HK Café 小云冰室", cuisine: "Hong Kong Style Cuisine", cuisineI18n: { zh: "港式茶餐厅" },
      hours: daily(iv("09:00", "21:00")), closures: closed("14/02/26", "21/02/26"), menu: "hk-cafe",
    },
  ]),
  ...block("ly3", [
    {
      lot: "G10", name: "3E", cuisine: "Mini Market", cuisineI18n: { zh: "超市" },
      hours: daily(iv("08:00", "26:00")), breakNote: "No closure. 16–21 Feb 2026: 10:00 AM – 10:00 PM", menu: "convenience",
    },
    {
      lot: "101", name: "Uni Hotpot 有你香锅", cuisine: "Mala Hotpot", cuisineI18n: { zh: "麻辣香锅" },
      hours: daily(iv("09:30", "21:00")), closures: closed("14/02/26", "21/02/26"), menu: "mala",
    },
    {
      lot: "102", name: "Takwa Muslim Stir Fry 中国穆斯林小炒", cuisine: "Muslim Chinese Cuisine", cuisineI18n: { zh: "穆斯林中餐" },
      hours: daily(iv("08:00", "20:00")), closures: closed("14/02/26", "19/02/26"), menu: "muslim-chinese",
    },
    {
      lot: "103", name: "Kami Cemerlang", cuisine: "Chinese Cuisine", cuisineI18n: { zh: "中餐" },
      hours: daily(iv("11:00", "20:30")), closures: closed("14/02/26", "22/02/26"), menu: "chinese",
    },
    { lot: "104", name: "Coming soon", cuisine: "", hours: daily(), comingSoon: true },
    {
      lot: "105", name: "Castle in the Sky 膳一城", cuisine: "Fruits · Snacks & Beverages", cuisineI18n: { zh: "水果 · 小吃与饮料" },
      hours: daily(iv("08:00", "21:00")), closures: closed("14/02/26", "19/02/26"), menu: "fruit-snacks",
    },
    {
      lot: "106", name: "Xiao Jiu Zhou 小九州", cuisine: "Chinese Cuisine", cuisineI18n: { zh: "中餐" },
      hours: offOn(daily(iv("10:00", "20:00")), SAT), closures: closed("10/02/26", "20/02/26"), menu: "chinese",
    },
    {
      lot: "107", name: "Mad Plate Express", cuisine: "Hot Plate Japanese Food", cuisineI18n: { zh: "日式铁板烧饭" },
      hours: daily(iv("10:00", "20:00")), closures: closed("13/02/26", "19/02/26"), menu: "japanese",
    },
    { lot: "108", name: "Coming soon", cuisine: "", hours: daily(), comingSoon: true },
    {
      lot: "109", name: "Yummi", cuisine: "Chinese Cuisine", cuisineI18n: { zh: "中餐" },
      hours: daily(iv("08:00", "20:00")), closures: closed("14/02/26", "19/02/26"), menu: "chinese",
    },
    {
      lot: "2F", name: "In The Campus 园子里", cuisine: "Asian Fusion", cuisineI18n: { zh: "亚洲美食" },
      hours: daily(iv("07:00", "23:00")), closures: closed("26/01/26", "20/02/26"), menu: "asian",
    },
  ]),
  ...block("music-island", [
    {
      lot: "GF", name: "Lake Front Café", cuisine: "Café", cuisineI18n: { zh: "咖啡厅" },
      hours: daily(iv("09:00", "24:00")), closures: closed("17/02/26"), menu: "cafe",
    },
  ]),
  ...block("a3", [
    {
      lot: "GF", name: "Zus Coffee", cuisine: "Café", cuisineI18n: { zh: "咖啡厅" },
      hours: daily(iv("08:00", "21:40")), closures: closed("16/02/26", "18/02/26"), menu: "coffee",
    },
  ]),
  ...block("iaec", [
    {
      lot: "GF", name: "Cotti Coffee", cuisine: "Café", cuisineI18n: { zh: "咖啡厅" },
      hours: daily(iv("08:00", "22:00")), closures: closed("17/02/26", "18/02/26"), menu: "coffee",
    },
    {
      lot: "LG", name: "Boyaxuan Chinese Restaurant 博雅轩中餐厅", cuisine: "Chinese Cuisine", cuisineI18n: { zh: "中餐" },
      hours: daily(iv("11:00", "14:30"), iv("16:30", "22:00")), menu: "chinese-restaurant",
    },
  ]),
];

export const stalls: Stall[] = allStalls.map((s) => {
  const copy = { ...s };
  delete copy.menu;
  return copy;
});

export const dishes: Dish[] = allStalls.flatMap((s) => (s.menu ? dummyMenu(s.id, s.canteenId, s.menu) : []));
