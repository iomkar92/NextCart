// Maps Supabase DB rows onto the storefront's presentation types.
import type { Product, Category, ProductVariant, Review } from "@/lib/types";
import type {
  Product as DbProduct,
  Category as DbCategory,
} from "@/lib/supabase/types";

// A products row as fetched with `categories(slug)` and `inventory(quantity)`
// embeds. PostgREST returns embeds as an object for to-one relationships, but
// we accept an array too and take the first element, to be defensive.
export type DbProductRow = DbProduct & {
  categories?: { slug: string | null } | { slug: string | null }[] | null;
  inventory?: { quantity: number } | { quantity: number }[] | null;
};

function first<T>(value: T | T[] | null | undefined): T | undefined {
  if (Array.isArray(value)) return value[0];
  return value ?? undefined;
}

export function mapProduct(row: DbProductRow): Product {
  const category = first(row.categories);
  const inventory = first(row.inventory);

  return {
    id: row.id,
    sku: row.sku,
    slug: row.slug,
    name: row.name,
    categorySlug: category?.slug ?? "",
    price: Number(row.price),
    compareAtPrice:
      row.compare_at_price != null ? Number(row.compare_at_price) : undefined,
    currency: "USD",
    images: row.images ?? [],
    shortDescription: row.short_description ?? "",
    description: row.description ?? "",
    variants: (row.variants as ProductVariant[] | null) ?? [],
    rating: Number(row.rating ?? 0),
    reviewCount: row.review_count ?? 0,
    reviews: (row.reviews as Review[] | null) ?? [],
    isNew: row.is_new ?? false,
    isFeatured: row.is_featured ?? false,
    stock: inventory?.quantity ?? 0,
    tags: row.tags ?? [],
  };
}

export function mapCategory(row: DbCategory): Category {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline ?? row.description ?? "",
    image: row.image_url ?? "",
  };
}
