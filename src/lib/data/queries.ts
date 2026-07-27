// Server-side catalog queries. Used by React Server Components (home page,
// product page, root layout). Client components read the same data from
// CatalogContext instead.
import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { mapProduct, mapCategory, type DbProductRow } from "@/lib/data/mappers";
import type { Product, Category } from "@/lib/types";

const PRODUCT_SELECT = "*, categories(slug), inventory(quantity)";

// Wrapped in React's per-request cache so the layout, home, Hero, Footer and
// FeaturedCategories all share a single DB round-trip per render.
export const getProducts = cache(async (): Promise<Product[]> => {
  const supabase = createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", "active")
    .order("created_at", { ascending: false });

  return ((data as DbProductRow[] | null) ?? []).map(mapProduct);
});

export const getCategories = cache(async (): Promise<Category[]> => {
  const supabase = createClient();
  const { data } = await supabase.from("categories").select("*").order("name");
  return (data ?? []).map(mapCategory);
});

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .eq("status", "active")
    .maybeSingle();

  return data ? mapProduct(data as DbProductRow) : null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.isFeatured);
}

export async function getNewProducts(): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.isNew);
}

export async function getRelatedProducts(
  product: Product,
  limit = 4
): Promise<Product[]> {
  const all = await getProducts();
  return all
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}
