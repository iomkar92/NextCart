export type Category = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

export type ProductVariant = {
  id: string;
  label: string; // e.g. "Black / M"
  inStock: boolean;
};

export type Review = {
  id: string;
  author: string;
  rating: number; // 1-5
  date: string;
  comment: string;
};

export type Product = {
  id: string;
  sku: string; // e.g. NC-0001
  slug: string;
  name: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  currency: "USD";
  images: string[];
  shortDescription: string;
  description: string;
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  isNew?: boolean;
  isFeatured?: boolean;
  stock: number;
  tags: string[];
};

export type CartLine = {
  productId: string;
  variantId: string;
  quantity: number;
};

export type Address = {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
};

export type Order = {
  id: string;
  date: string;
  status: "Processing" | "Shipped" | "Delivered";
  total: number;
  items: { name: string; quantity: number; price: number; image: string }[];
};
