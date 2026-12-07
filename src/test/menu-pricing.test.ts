import { describe, expect, it } from "vitest";
import {
  extras,
  menu,
  milks,
  orderMessage,
  orderTotal,
  sizes,
  unitPrice,
  type OrderLine,
} from "@/features/menu/menu-data";
const spanish = menu.find((item) => item.name.en === "Spanish Latte");
if (!spanish) throw new Error("Spanish latte is required");
const line: OrderLine = {
  key: 1,
  item: spanish,
  size: 0,
  milk: 0,
  extras: [],
  notes: "",
  quantity: 1,
};
describe("Café price rules", () => {
  it.each([
    ["Spanish Latte", 95],
    ["Flat White", 85],
    ["Iced Matcha", 115],
    ["San Sebastian Cheesecake", 120],
    ["Turkey & Cheese Croissant", 110],
  ])("%s costs %s EGP", (name, price) => {
    expect(menu.find((item) => item.name.en === name)?.price).toBe(price);
  });
  it("sizes add 0, 15, and 30 EGP", () => {
    expect(sizes.map((option) => option.price)).toEqual([0, 15, 30]);
    expect(unitPrice({ ...line, size: 2 })).toBe(125);
  });
  it("milk adds 0, 25, and 0 EGP", () => {
    expect(milks.map((option) => option.price)).toEqual([0, 25, 0]);
    expect(unitPrice({ ...line, milk: 1 })).toBe(120);
  });
  it("espresso and caramel extras add 20 and 15 EGP", () => {
    expect(extras.map((option) => option.price)).toEqual([20, 15]);
    expect(unitPrice({ ...line, extras: [0, 1] })).toBe(130);
  });
  it("combines customizations and quantity exactly", () => {
    expect(orderTotal([{ ...line, size: 1, milk: 1, extras: [0, 1], quantity: 2 }])).toBe(340);
  });
  it("does not charge drink options on food", () => {
    const food = menu.find((item) => item.name.en === "San Sebastian Cheesecake");
    if (!food) throw new Error("Cheesecake required");
    expect(unitPrice({ ...line, item: food, size: 2, milk: 1, extras: [0, 1] })).toBe(120);
  });
  it("includes table, customizations, quantity and total in English", () => {
    const message = orderMessage(
      [{ ...line, size: 1, milk: 1, extras: [0], quantity: 2 }],
      "en",
      "dine",
      12,
      "",
    );
    expect(message).toContain("Dine-in • Table 12");
    expect(message).toContain("2 × Spanish Latte — 310 EGP");
    expect(message).toContain("Medium · Oat milk · Extra espresso shot");
    expect(message).toContain("Total: 310 EGP");
  });
  it("uses Arabic menu and customization data for takeaway", () => {
    const message = orderMessage([{ ...line, milk: 1 }], "ar", "takeaway", 1, "سارة");
    expect(message).toContain("تيك أواي • الاسم: سارة");
    expect(message).toContain("سبانيش لاتيه");
    expect(message).toContain("حليب الشوفان");
    expect(message).toContain("الإجمالي: 120 ج.م");
  });
});
