import { describe, expect, it } from "vitest";

import { FREE_EXCHANGE_DAYS, getDeliveryFee, products, sizeGuide } from "@/lib/plainfold-data";

describe("Plainfold store rules", () => {
  it("keeps product prices in Bangladeshi Taka", () => {
    const prices = Object.fromEntries(products.map(({ slug, price }) => [slug, price]));

    expect(prices).toEqual({
      "daily-crew-tee": 490,
      "heavyweight-tee": 590,
      "pocket-tee": 540,
      "henley-tee": 620,
      "oxford-shirt": 890,
      "cotton-linen-shirt": 850,
      "band-collar-shirt": 790,
      "everyday-poplin-shirt": 750,
    });
  });

  it("charges ৳70 inside Dhaka at ৳1,500 and unlocks free delivery above it", () => {
    expect(getDeliveryFee(1500, "inside")).toBe(70);
    expect(getDeliveryFee(1501, "inside")).toBe(0);
  });

  it("charges ৳130 outside Dhaka at ৳1,500 and unlocks free delivery above it", () => {
    expect(getDeliveryFee(1500, "outside")).toBe(130);
    expect(getDeliveryFee(1501, "outside")).toBe(0);
  });

  it("keeps the size guide measurements in centimetres", () => {
    expect(sizeGuide.map(({ size, chest, length }) => [size, chest, length])).toEqual([
      ["S", 96, 68],
      ["M", 102, 70],
      ["L", 108, 72],
      ["XL", 114, 74],
      ["XXL", 120, 76],
    ]);
  });

  it("allows free size exchange within seven days", () => {
    expect(FREE_EXCHANGE_DAYS).toBe(7);
  });
});