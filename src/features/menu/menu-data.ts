export type Lang = "en" | "ar";
export type Category = "all" | "hot" | "iced" | "desserts" | "breakfast";
export type Localized = { en: string; ar: string };
export type MenuItem = {
  id: number;
  name: Localized;
  description: Localized;
  price: number;
  category: Exclude<Category, "all">;
  badge?: Localized;
};
const l = (en: string, ar: string): Localized => ({ en, ar });
export const categories: { id: Category; label: Localized }[] = [
  { id: "all", label: l("All items", "كل المنيو") },
  { id: "hot", label: l("Hot drinks", "مشروبات ساخنة") },
  { id: "iced", label: l("Iced coffee", "مشروبات باردة") },
  { id: "desserts", label: l("Desserts", "حلويات") },
  { id: "breakfast", label: l("Breakfast", "فطار") },
];
export const menu: MenuItem[] = [
  {
    id: 0,
    name: l("Espresso", "إسبريسو"),
    description: l(
      "A rich double shot of our signature house blend.",
      "دبل شوت غني من خلطة البن المميزة عندنا.",
    ),
    price: 60,
    category: "hot",
  },
  {
    id: 1,
    name: l("Flat White", "فلات وايت"),
    description: l(
      "Double espresso, silky steamed milk. Perfectly balanced.",
      "دبل إسبريسو وحليب مبخر ناعم، بتوازن مثالي.",
    ),
    price: 85,
    category: "hot",
    badge: l("House favorite", "اختيار صفا"),
  },
  {
    id: 2,
    name: l("Cappuccino", "كابتشينو"),
    description: l(
      "Espresso, steamed milk & a cloud of velvety foam.",
      "إسبريسو وحليب مبخر وطبقة رغوة ناعمة.",
    ),
    price: 80,
    category: "hot",
  },
  {
    id: 3,
    name: l("Spanish Latte", "سبانيش لاتيه"),
    description: l(
      "Espresso, fresh milk & sweet condensed milk.",
      "إسبريسو وحليب طازج وحليب مكثف محلى.",
    ),
    price: 95,
    category: "hot",
    badge: l("Bestseller", "الأكثر طلبًا"),
  },
  {
    id: 4,
    name: l("Iced Spanish Latte", "آيس سبانيش لاتيه"),
    description: l(
      "Our sweet signature latte, poured over ice.",
      "اللاتيه المميز بالحليب المكثف، مع مكعبات الثلج.",
    ),
    price: 100,
    category: "iced",
    badge: l("Bestseller", "الأكثر طلبًا"),
  },
  {
    id: 5,
    name: l("Iced Americano", "آيس أمريكانو"),
    description: l(
      "Double espresso, chilled water & ice. Bold and refreshing.",
      "دبل إسبريسو ومياه باردة وثلج. غني ومنعش.",
    ),
    price: 75,
    category: "iced",
  },
  {
    id: 6,
    name: l("Iced Matcha", "آيس ماتشا"),
    description: l(
      "Japanese matcha, fresh milk & a touch of vanilla.",
      "ماتشا يابانية وحليب طازج ولمسة فانيليا.",
    ),
    price: 115,
    category: "iced",
  },
  {
    id: 7,
    name: l("Cold Brew", "كولد برو"),
    description: l(
      "Slow-steeped coffee for 18 hours. Smooth, naturally sweet.",
      "قهوة منقوعة على البارد ١٨ ساعة، ناعمة بحلاوة طبيعية.",
    ),
    price: 90,
    category: "iced",
  },
  {
    id: 8,
    name: l("San Sebastian Cheesecake", "سان سيباستيان تشيز كيك"),
    description: l(
      "Cream cheese, caramelized top & a soft, creamy center.",
      "جبنة كريمية وسطح مكرمل وقلب ناعم غني.",
    ),
    price: 120,
    category: "desserts",
    badge: l("Must try", "لازم تجربها"),
  },
  {
    id: 9,
    name: l("Butter Croissant", "كرواسون بالزبدة"),
    description: l(
      "Freshly baked, flaky layers of golden French butter pastry.",
      "مخبوز طازج بطبقات ذهبية هشة من الزبدة الفرنسية.",
    ),
    price: 65,
    category: "desserts",
  },
  {
    id: 10,
    name: l("Chocolate Brownie", "براوني بالشوكولاتة"),
    description: l(
      "Dark chocolate, butter & a deliciously fudgy center.",
      "شوكولاتة داكنة وزبدة وقلب غني بالشوكولاتة.",
    ),
    price: 85,
    category: "desserts",
  },
  {
    id: 11,
    name: l("Cinnamon Roll", "سينامون رول"),
    description: l(
      "Soft cinnamon pastry with cream cheese icing.",
      "معجنات قرفة طرية مع صوص الجبنة الكريمية.",
    ),
    price: 90,
    category: "desserts",
  },
  {
    id: 12,
    name: l("Turkey & Cheese Croissant", "كرواسون رومي وجبنة"),
    description: l(
      "Smoked turkey, melted cheese & a buttery croissant.",
      "رومي مدخن وجبنة سايحة في كرواسون بالزبدة.",
    ),
    price: 110,
    category: "breakfast",
  },
  {
    id: 13,
    name: l("Avocado Toast", "توست بالأفوكادو"),
    description: l(
      "Sourdough, smashed avocado, poached egg & chili flakes.",
      "ساوردو وأفوكادو وبيضة مسلوقة ورشة شطة.",
    ),
    price: 145,
    category: "breakfast",
  },
  {
    id: 14,
    name: l("Scrambled Eggs on Toast", "توست بالبيض المخفوق"),
    description: l(
      "Creamy scrambled eggs, sourdough & fresh herbs.",
      "بيض مخفوق كريمي وخبز ساوردو وأعشاب طازجة.",
    ),
    price: 105,
    category: "breakfast",
  },
  {
    id: 15,
    name: l("Greek Yogurt & Granola", "زبادي يوناني وجرانولا"),
    description: l(
      "Greek yogurt, crunchy oat granola, berries & honey.",
      "زبادي يوناني وجرانولا شوفان وتوت وعسل.",
    ),
    price: 95,
    category: "breakfast",
  },
];
export const sizes = [
  { label: l("Small", "صغير"), price: 0 },
  { label: l("Medium", "وسط"), price: 15 },
  { label: l("Large", "كبير"), price: 30 },
];
export const milks = [
  { label: l("Full cream", "كامل الدسم"), price: 0 },
  { label: l("Oat milk", "حليب الشوفان"), price: 25 },
  { label: l("Skim", "خالي الدسم"), price: 0 },
];
export const extras = [
  { label: l("Extra espresso shot", "شوت إسبريسو إضافي"), price: 20 },
  { label: l("Caramel drizzle", "صوص كراميل"), price: 15 },
];
export type OrderLine = {
  key: number;
  item: MenuItem;
  size: number;
  milk: number;
  extras: number[];
  notes: string;
  quantity: number;
};
export const isDrink = (item: MenuItem) => item.category === "hot" || item.category === "iced";
export function unitPrice(line: Omit<OrderLine, "key">): number {
  return (
    line.item.price +
    (isDrink(line.item)
      ? (sizes[line.size]?.price ?? 0) +
        (milks[line.milk]?.price ?? 0) +
        line.extras.reduce((sum, index) => sum + (extras[index]?.price ?? 0), 0)
      : 0)
  );
}
export function orderTotal(lines: OrderLine[]): number {
  return lines.reduce((sum, line) => sum + unitPrice(line) * line.quantity, 0);
}
export function lineOptions(line: OrderLine, lang: Lang): string {
  return [
    ...(isDrink(line.item)
      ? [
          sizes[line.size]?.label[lang],
          milks[line.milk]?.label[lang],
          ...line.extras.map((i) => extras[i]?.label[lang]),
        ]
      : []),
    line.notes,
  ]
    .filter(Boolean)
    .join(" · ");
}
export function orderMessage(
  lines: OrderLine[],
  lang: Lang,
  mode: "dine" | "takeaway",
  table: number,
  name: string,
): string {
  const ar = lang === "ar";
  return [
    ar ? "طلب جديد — صفا كافيه" : "New order — Safa Roastery & Café",
    mode === "dine"
      ? ar
        ? `داخل الكافيه • طاولة ${table}`
        : `Dine-in • Table ${table}`
      : ar
        ? `تيك أواي • الاسم: ${name.trim()}`
        : `Takeaway • Name: ${name.trim()}`,
    "",
    ...lines.map(
      (line) =>
        `${line.quantity} × ${line.item.name[lang]} — ${unitPrice(line) * line.quantity} ${ar ? "ج.م" : "EGP"}${lineOptions(line, lang) ? `\n  ${lineOptions(line, lang)}` : ""}`,
    ),
    "",
    `${ar ? "الإجمالي" : "Total"}: ${orderTotal(lines)} ${ar ? "ج.م" : "EGP"}`,
  ].join("\n");
}
