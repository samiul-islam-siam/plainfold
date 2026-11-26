import { productImages } from "@/lib/plainfold-assets";

export const FREE_DELIVERY_THRESHOLD = 1500;
export const FREE_EXCHANGE_DAYS = 7;

export const sizeGuide = [
  { size: "S", chest: 96, length: 68 },
  { size: "M", chest: 102, length: 70 },
  { size: "L", chest: 108, length: 72 },
  { size: "XL", chest: 114, length: 74 },
  { size: "XXL", chest: 120, length: 76 },
] as const;

export type DeliveryRegion = "inside" | "outside";
export type PaymentMethod = "Cash on delivery" | "bKash" | "Nagad" | "Card";
export type ProductCategory = "Tees" | "Shirts";

export const deliveryOptions: Record<DeliveryRegion, { label: string; price: number; timing: string }> = {
  inside: { label: "Inside Dhaka", price: 70, timing: "2–3 days" },
  outside: { label: "Outside Dhaka", price: 130, timing: "3–5 days" },
};

export const paymentMethods: PaymentMethod[] = ["Cash on delivery", "bKash", "Nagad", "Card"];

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  colors: string[];
  colorSwatches: Record<string, string>;
  image: string;
  imageAlt: string;
  fabric: string;
  description: string;
  details: string[];
  badge?: string;
  rating: number;
  reviews: number;
};

export const products: Product[] = [
  {
    slug: "daily-crew-tee",
    name: "Daily Crew Tee",
    price: 490,
    category: "Tees",
    colors: ["Oat", "Navy", "Olive", "Grey"],
    colorSwatches: { Oat: "swatch-oat", Navy: "swatch-navy", Olive: "swatch-olive", Grey: "swatch-grey" },
    image: productImages["daily-crew-tee"],
    imageAlt: "A plain oat crew-neck tee on a white background",
    fabric: "180 GSM combed cotton",
    description: "A clean, easy-wearing crew neck made for the days that do not need a second thought.",
    details: ["Soft combed cotton", "A regular fit that layers easily", "Made in partner workshops in Narayanganj"],
    badge: "Best seller",
    rating: 4.8,
    reviews: 124,
  },
  {
    slug: "heavyweight-tee",
    name: "Heavyweight Tee",
    price: 590,
    category: "Tees",
    colors: ["Black", "Brown", "Oat"],
    colorSwatches: { Black: "swatch-black", Brown: "swatch-brown", Oat: "swatch-oat" },
    image: productImages["heavyweight-tee"],
    imageAlt: "Two plain black heavyweight tees on hangers",
    fabric: "220 GSM pre-shrunk cotton",
    description: "A little more weight, a little more structure. This is the tee to reach for when the day runs long.",
    details: ["220 GSM cotton jersey", "Pre-shrunk for a steadier fit", "Made in partner workshops in Narayanganj"],
    rating: 4.7,
    reviews: 68,
  },
  {
    slug: "pocket-tee",
    name: "Pocket Tee",
    price: 540,
    category: "Tees",
    colors: ["Sand", "Olive", "White"],
    colorSwatches: { Sand: "swatch-sand", Olive: "swatch-olive", White: "swatch-white" },
    image: productImages["pocket-tee"],
    imageAlt: "A man wearing a plain sand-coloured tee with a chest pocket",
    fabric: "180 GSM combed cotton",
    description: "The same easy shape, with one useful detail. A simple pocket keeps this one just a little different.",
    details: ["Soft combed cotton", "Single chest pocket", "Made in partner workshops in Narayanganj"],
    rating: 4.6,
    reviews: 41,
  },
  {
    slug: "henley-tee",
    name: "Henley Tee",
    price: 620,
    category: "Tees",
    colors: ["Grey", "Rust"],
    colorSwatches: { Grey: "swatch-grey", Rust: "swatch-rust" },
    image: productImages["henley-tee"],
    imageAlt: "A man wearing a plain black henley with a button placket",
    fabric: "200 GSM cotton slub",
    description: "A relaxed cotton slub with a short button placket. Familiar, with a little more texture.",
    details: ["Textured cotton slub", "Three-button neckline", "Made in partner workshops in Narayanganj"],
    badge: "New",
    rating: 4.8,
    reviews: 17,
  },
  {
    slug: "oxford-shirt",
    name: "Oxford Shirt",
    price: 890,
    category: "Shirts",
    colors: ["Light blue", "White"],
    colorSwatches: { "Light blue": "swatch-blue", White: "swatch-white" },
    image: productImages["oxford-shirt"],
    imageAlt: "A light blue oxford shirt with rolled sleeves on a wooden hanger",
    fabric: "Cotton oxford",
    description: "A button-down collar and a comfortable cotton oxford weave make this an easy everyday shirt.",
    details: ["Breathable cotton oxford", "Button-down collar", "Made in partner workshops in Narayanganj"],
    rating: 4.8,
    reviews: 38,
  },
  {
    slug: "cotton-linen-shirt",
    name: "Cotton-Linen Shirt",
    price: 850,
    category: "Shirts",
    colors: ["Oat", "Olive"],
    colorSwatches: { Oat: "swatch-oat", Olive: "swatch-olive" },
    image: productImages["cotton-linen-shirt"],
    imageAlt: "A man wearing a relaxed short-sleeve oat shirt over a white tee",
    fabric: "70% cotton, 30% linen",
    description: "The softness of cotton with the airy feel of linen. A relaxed layer for warmer days.",
    details: ["70% cotton, 30% linen", "Lightweight everyday shape", "Made in partner workshops in Narayanganj"],
    rating: 4.7,
    reviews: 26,
  },
  {
    slug: "band-collar-shirt",
    name: "Band-Collar Shirt",
    price: 790,
    category: "Shirts",
    colors: ["Brown", "Grey"],
    colorSwatches: { Brown: "swatch-brown", Grey: "swatch-grey" },
    image: productImages["band-collar-shirt"],
    imageAlt: "A grey short-sleeve band-collar linen shirt hanging from a branch",
    fabric: "Cotton poplin",
    description: "A simple poplin shirt with a neat band collar. Easy to wear, easy to make your own.",
    details: ["Smooth cotton poplin", "Clean band collar", "Made in partner workshops in Narayanganj"],
    rating: 4.6,
    reviews: 19,
  },
  {
    slug: "everyday-poplin-shirt",
    name: "Everyday Poplin Shirt",
    price: 750,
    category: "Shirts",
    colors: ["White", "Navy"],
    colorSwatches: { White: "swatch-white", Navy: "swatch-navy" },
    image: productImages["everyday-poplin-shirt"],
    imageAlt: "A crisp white poplin shirt on a hanger",
    fabric: "Cotton poplin",
    description: "A crisp, light poplin shirt that works just as well on its own as it does under a layer.",
    details: ["Lightweight cotton poplin", "Regular everyday fit", "Made in partner workshops in Narayanganj"],
    rating: 4.7,
    reviews: 33,
  },
];

export const announcementMessages = [
  "Free delivery on orders over ৳1,500",
  "Cash on delivery across Bangladesh",
  "Free size exchange within 7 days",
];

export function getDeliveryFee(subtotal: number, region: DeliveryRegion) {
  return subtotal > FREE_DELIVERY_THRESHOLD ? 0 : deliveryOptions[region].price;
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(amount: number) {
  return `৳${amount.toLocaleString("en-BD")}`;
}

