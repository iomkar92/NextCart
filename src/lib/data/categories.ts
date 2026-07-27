import { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    id: "cat-1",
    slug: "audio",
    name: "Audio",
    tagline: "Headphones, speakers & sound",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&q=80",
  },
  {
    id: "cat-2",
    slug: "carry",
    name: "Carry",
    tagline: "Bags, packs & everyday carry",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&q=80",
  },
  {
    id: "cat-3",
    slug: "desk",
    name: "Desk",
    tagline: "Tools for the workspace",
    image: "https://images.unsplash.com/photo-1519219788971-717aecc7f4a2?w=1200&q=80",
  },
  {
    id: "cat-4",
    slug: "wearables",
    name: "Wearables",
    tagline: "Watches, rings & wearable tech",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80",
  },
  {
    id: "cat-5",
    slug: "home",
    name: "Home",
    tagline: "Objects for daily life",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
  },
  {
    id: "cat-6",
    slug: "outdoor",
    name: "Outdoor",
    tagline: "Built for movement",
    image: "https://images.unsplash.com/photo-1502904550040-7534597429ae?w=1200&q=80",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}
