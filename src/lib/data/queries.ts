// Server-side catalog queries. Used by React Server Components (home page,
// product page, root layout). Client components read the same data from
// CatalogContext instead.
//
// When the Supabase catalog is empty (e.g. before migration 0003 is seeded),
// these fall back to the static demo catalog in `./fallback`, so the storefront
// always has products to show. Once the DB has products, live data takes over.
import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { mapProduct, mapCategory, type DbProductRow } from "@/lib/data/mappers";
import { STATIC_PRODUCTS, STATIC_CATEGORIES } from "@/lib/data/fallback";
import type { Product, Category } from "@/lib/types";

const PRODUCT_SELECT = "*, categories(slug), inventory(quantity)";

// Raw DB products, cached per request. Returns [] when the table is empty or
// the query fails (e.g. the storefront columns aren't there yet).
const fetchDbProducts = cache(async (): Promise<DbProductRow[]> => {
  const supabase = createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", "active")
    .order("created_at", { ascending: false });
  return (data as DbProductRow[] | null) ?? [];
});

export const getProducts = cache(async (): Promise<Product[]> => {
  const rows = await fetchDbProducts();
  return rows.length ? rows.map(mapProduct) : STATIC_PRODUCTS;
});

export const getCategories = cache(async (): Promise<Category[]> => {
  // If the catalog isn't seeded, use the static categories (they carry the
  // taglines/images the DB rows may not have yet).
  const dbProducts = await fetchDbProducts();
  if (!dbProducts.length) return STATIC_CATEGORIES;

  const supabase = createClient();
  const { data } = await supabase.from("categories").select("*").order("name");
  return data && data.length ? data.map(mapCategory) : STATIC_CATEGORIES;
});

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .eq("status", "active")
    .maybeSingle();

  if (data) return mapProduct(data as DbProductRow);

  // Not in the DB — fall back to the static catalog (also covers the unseeded
  // case where the products table is empty).
  const all = await getProducts();
  return all.find((p) => p.slug === slug) ?? null;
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
