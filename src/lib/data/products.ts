import { Product } from "@/lib/types";

const sampleReviews = (seed: number) => [
  {
    id: `r-${seed}-1`,
    author: "Priya S.",
    rating: 5,
    date: "2026-06-02",
    comment:
      "Exactly as described, arrived fast and the build quality is much better than I expected for the price.",
  },
  {
    id: `r-${seed}-2`,
    author: "Marcus L.",
    rating: 4,
    date: "2026-05-18",
    comment: "Solid everyday piece. Only wish it came in one more colorway.",
  },
];

export const products: Product[] = [
  {
    id: "p-1",
    sku: "NC-0001",
    slug: "aro-wireless-headphones",
    name: "Aro Wireless Headphones",
    categorySlug: "audio",
    price: 179,
    compareAtPrice: 219,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200&q=80",
    ],
    shortDescription: "Over-ear headphones with adaptive noise cancelling.",
    description:
      "Aro pairs a 40mm driver with adaptive ANC that recalibrates every few seconds to your environment. 32-hour battery, memory-foam ear cups, and a fold-flat hinge for travel.",
    variants: [
      { id: "v1", label: "Charcoal", inStock: true },
      { id: "v2", label: "Sandstone", inStock: true },
      { id: "v3", label: "Moss", inStock: false },
    ],
    rating: 4.6,
    reviewCount: 128,
    reviews: sampleReviews(1),
    isFeatured: true,
    stock: 42,
    tags: ["bestseller"],
  },
  {
    id: "p-2",
    sku: "NC-0002",
    slug: "field-tote-bag",
    name: "Field Tote Bag",
    categorySlug: "carry",
    price: 89,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=1200&q=80",
    ],
    shortDescription: "Waxed-canvas tote with a leather base and long straps.",
    description:
      "Cut from 18oz waxed canvas with a full-grain leather base panel, the Field Tote carries a 15-inch laptop, a change of clothes, and still has room for groceries on the way home.",
    variants: [
      { id: "v1", label: "Olive", inStock: true },
      { id: "v2", label: "Black", inStock: true },
    ],
    rating: 4.8,
    reviewCount: 74,
    reviews: sampleReviews(2),
    isFeatured: true,
    isNew: true,
    stock: 18,
    tags: ["new"],
  },
  {
    id: "p-3",
    sku: "NC-0003",
    slug: "desk-lamp-arc",
    name: "Arc Desk Lamp",
    categorySlug: "desk",
    price: 129,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&q=80",
      "https://images.unsplash.com/photo-1524634126442-357e0eac3c14?w=1200&q=80",
    ],
    shortDescription: "Dimmable LED task lamp with a counterweighted arm.",
    description:
      "A counterweighted steel arm holds its position at any angle. Touch-dim from 2700K to 4000K, with a USB-C port built into the base for charging a phone while you work.",
    variants: [
      { id: "v1", label: "Matte Black", inStock: true },
      { id: "v2", label: "Warm White", inStock: true },
    ],
    rating: 4.4,
    reviewCount: 51,
    reviews: sampleReviews(3),
    stock: 30,
    tags: [],
  },
  {
    id: "p-4",
    sku: "NC-0004",
    slug: "loop-hybrid-watch",
    name: "Loop Hybrid Watch",
    categorySlug: "wearables",
    price: 249,
    compareAtPrice: 289,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1200&q=80",
    ],
    shortDescription: "Analog face, two-week battery, hidden activity tracking.",
    description:
      "Loop looks like a plain analog watch and behaves like one — until you check the app. Two-week battery life, swim-proof to 50m, and a sapphire crystal face.",
    variants: [
      { id: "v1", label: "Steel / Brown Strap", inStock: true },
      { id: "v2", label: "Black / Black Strap", inStock: true },
    ],
    rating: 4.5,
    reviewCount: 96,
    reviews: sampleReviews(4),
    isFeatured: true,
    stock: 25,
    tags: ["bestseller"],
  },
  {
    id: "p-5",
    sku: "NC-0005",
    slug: "kettle-pour-over",
    name: "Pour-Over Kettle",
    categorySlug: "home",
    price: 69,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80",
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=80",
    ],
    shortDescription: "Gooseneck kettle with an integrated thermometer.",
    description:
      "A precision gooseneck spout for slow, even pours, with a thermometer built directly into the lid so you can hit your target temperature without guessing.",
    variants: [{ id: "v1", label: "Brushed Steel", inStock: true }],
    rating: 4.7,
    reviewCount: 63,
    reviews: sampleReviews(5),
    isNew: true,
    stock: 40,
    tags: ["new"],
  },
  {
    id: "p-6",
    sku: "NC-0006",
    slug: "trail-daypack-22l",
    name: "Trail Daypack 22L",
    categorySlug: "outdoor",
    price: 139,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=1200&q=80",
      "https://images.unsplash.com/photo-1622260614153-03223fb1c99a?w=1200&q=80",
    ],
    shortDescription: "22L pack with a ventilated back panel and rain cover.",
    description:
      "Built for full-day routes: a ventilated foam back panel, hip-belt pockets you can reach without stopping, and a packed-in rain cover for when the forecast turns.",
    variants: [
      { id: "v1", label: "Slate", inStock: true },
      { id: "v2", label: "Rust", inStock: true },
    ],
    rating: 4.3,
    reviewCount: 39,
    reviews: sampleReviews(6),
    stock: 22,
    tags: [],
  },
  {
    id: "p-7",
    sku: "NC-0007",
    slug: "mini-bluetooth-speaker",
    name: "Pebble Mini Speaker",
    categorySlug: "audio",
    price: 59,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=1200&q=80",
      "https://images.unsplash.com/photo-1596460107916-430662021049?w=1200&q=80",
    ],
    shortDescription: "Palm-sized speaker, IP67 rated, 12-hour battery.",
    description:
      "Fully waterproof and dust-proof, the Pebble clips onto a bag strap and still puts out surprisingly full sound for something this small.",
    variants: [
      { id: "v1", label: "Coral", inStock: true },
      { id: "v2", label: "Graphite", inStock: true },
      { id: "v3", label: "Sky", inStock: true },
    ],
    rating: 4.2,
    reviewCount: 210,
    reviews: sampleReviews(7),
    stock: 80,
    tags: ["bestseller"],
  },
  {
    id: "p-8",
    sku: "NC-0008",
    slug: "leather-card-wallet",
    name: "Slim Card Wallet",
    categorySlug: "carry",
    price: 49,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=1200&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80",
    ],
    shortDescription: "Full-grain leather wallet, holds up to 8 cards.",
    description:
      "A single fold of vegetable-tanned leather that gets better with age. Holds up to eight cards and folded cash without adding bulk to a front pocket.",
    variants: [
      { id: "v1", label: "Cognac", inStock: true },
      { id: "v2", label: "Black", inStock: true },
    ],
    rating: 4.6,
    reviewCount: 88,
    reviews: sampleReviews(8),
    stock: 60,
    tags: [],
  },
  {
    id: "p-9",
    sku: "NC-0009",
    slug: "mechanical-keyboard-tkl",
    name: "Keystone TKL Keyboard",
    categorySlug: "desk",
    price: 159,
    compareAtPrice: 179,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&q=80",
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1200&q=80",
    ],
    shortDescription: "Hot-swappable tenkeyless keyboard with a gasket mount.",
    description:
      "A gasket-mounted case tuned for a softer, quieter keystroke. Hot-swap switch sockets mean you can change the feel without picking up a soldering iron.",
    variants: [
      { id: "v1", label: "Linear Switches", inStock: true },
      { id: "v2", label: "Tactile Switches", inStock: true },
    ],
    rating: 4.7,
    reviewCount: 145,
    reviews: sampleReviews(9),
    isFeatured: true,
    stock: 35,
    tags: ["bestseller"],
  },
  {
    id: "p-10",
    sku: "NC-0010",
    slug: "ceramic-pour-set",
    name: "Ceramic Pour Set",
    categorySlug: "home",
    price: 45,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1200&q=80",
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1200&q=80",
    ],
    shortDescription: "Two mugs and a carafe, hand-glazed in small batches.",
    description:
      "Each piece is hand-glazed, so no two sets are identical. Includes a 1L carafe and two 300ml mugs, all stoneware and dishwasher-safe.",
    variants: [
      { id: "v1", label: "Sand", inStock: true },
      { id: "v2", label: "Slate", inStock: true },
    ],
    rating: 4.5,
    reviewCount: 29,
    reviews: sampleReviews(10),
    isNew: true,
    stock: 15,
    tags: ["new"],
  },
  {
    id: "p-11",
    sku: "NC-0011",
    slug: "insulated-bottle-750",
    name: "Insulated Bottle 750ml",
    categorySlug: "outdoor",
    price: 39,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1200&q=80",
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1200&q=80",
    ],
    shortDescription: "Double-wall steel bottle, cold for 24 hours.",
    description:
      "Double-wall vacuum insulation keeps cold drinks cold for 24 hours and hot drinks hot for 12. A wide mouth fits standard ice cubes.",
    variants: [
      { id: "v1", label: "Forest", inStock: true },
      { id: "v2", label: "Clay", inStock: true },
      { id: "v3", label: "Steel", inStock: true },
    ],
    rating: 4.4,
    reviewCount: 172,
    reviews: sampleReviews(11),
    stock: 90,
    tags: [],
  },
  {
    id: "p-12",
    sku: "NC-0012",
    slug: "smart-ring-pulse",
    name: "Pulse Smart Ring",
    categorySlug: "wearables",
    price: 299,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80",
    ],
    shortDescription: "Sleep and recovery tracking in a titanium ring.",
    description:
      "No screen, no vibrations — just a titanium ring that tracks sleep stages, resting heart rate, and recovery, synced to an app you check when you want to.",
    variants: [
      { id: "v1", label: "Size 8", inStock: true },
      { id: "v2", label: "Size 9", inStock: true },
      { id: "v3", label: "Size 10", inStock: false },
    ],
    rating: 4.1,
    reviewCount: 54,
    reviews: sampleReviews(12),
    stock: 12,
    tags: [],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string) {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.isFeatured);
}

export function getNewProducts() {
  return products.filter((p) => p.isNew);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
}
