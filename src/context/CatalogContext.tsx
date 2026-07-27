"use client";

import { createContext, useContext, useMemo, ReactNode } from "react";
import type { Product, Category } from "@/lib/types";

type CatalogContextValue = {
  products: Product[];
  categories: Category[];
  getProductById: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;
  getCategoryBySlug: (slug: string) => Category | undefined;
  searchProducts: (query: string) => Product[];
};

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);

// The catalog is fetched once on the server (root layout) and passed in here,
// so every client component reads it synchronously with no loading state.
export function CatalogProvider({
  products,
  categories,
  children,
}: {
  products: Product[];
  categories: Category[];
  children: ReactNode;
}) {
  const value = useMemo<CatalogContextValue>(() => {
    const bySlug = new Map(products.map((p) => [p.slug, p]));
    const byId = new Map(products.map((p) => [p.id, p]));
    const catBySlug = new Map(categories.map((c) => [c.slug, c]));

    return {
      products,
      categories,
      getProductById: (id) => byId.get(id),
      getProductBySlug: (slug) => bySlug.get(slug),
      getCategoryBySlug: (slug) => catBySlug.get(slug),
      searchProducts: (query) => {
        const q = query.trim().toLowerCase();
        if (!q) return [];
        return products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        );
      },
    };
  }, [products, categories]);

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used within a CatalogProvider");
  return ctx;
}
