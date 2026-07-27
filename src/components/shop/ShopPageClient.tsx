"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import ProductGrid from "@/components/product/ProductGrid";
import ShopFilters, { SortOption, SORT_LABELS } from "@/components/shop/ShopFilters";

const PRICE_CEILING = 300;

export default function ShopPageClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const { products, getCategoryBySlug } = useCatalog();

  const [category, setCategory] = useState<string | null>(initialCategory);
  const [sort, setSort] = useState<SortOption>("featured");
  const [maxPrice, setMaxPrice] = useState(PRICE_CEILING);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (category) list = list.filter((p) => p.categorySlug === category);

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        list = [...list].sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
    return list;
  }, [products, category, sort, maxPrice]);

  const activeCategoryData = category ? getCategoryBySlug(category) : null;

  return (
    <div className="container-page py-10 md:py-14">
      <div className="mb-8 md:mb-12">
        <span className="font-mono text-xs uppercase tracking-widest2 text-signal">Shop</span>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight mt-1">
          {activeCategoryData ? activeCategoryData.name : "All products"}
        </h1>
        {activeCategoryData && (
          <p className="text-ink-soft mt-2 max-w-md">{activeCategoryData.tagline}</p>
        )}
      </div>

      <div className="flex items-center justify-between mb-6 md:hidden">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center gap-2 text-sm font-mono uppercase tracking-widest2"
        >
          <SlidersHorizontal size={15} /> Filter & sort
        </button>
        <span className="text-xs text-ink-faint font-mono">{filtered.length} results</span>
      </div>

      <div className="grid md:grid-cols-[220px_1fr] gap-10">
        <aside className="hidden md:block">
          <ShopFilters
            activeCategory={category}
            onCategoryChange={setCategory}
            sort={sort}
            onSortChange={setSort}
            maxPrice={maxPrice}
            priceCeiling={PRICE_CEILING}
            onMaxPriceChange={setMaxPrice}
            resultCount={filtered.length}
          />
        </aside>

        <div>
          <div className="hidden md:flex items-center justify-between mb-6">
            <span className="text-sm text-ink-soft">{filtered.length} results</span>
          </div>
          <ProductGrid products={filtered} />
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-bg flex flex-col md:hidden">
          <div className="flex items-center justify-between h-16 container-page border-b border-line">
            <span className="font-mono text-xs uppercase tracking-widest2">Filter & sort</span>
            <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
              <X size={20} />
            </button>
          </div>
          <div className="container-page py-8 overflow-y-auto flex-1">
            <ShopFilters
              activeCategory={category}
              onCategoryChange={setCategory}
              sort={sort}
              onSortChange={setSort}
              maxPrice={maxPrice}
              priceCeiling={PRICE_CEILING}
              onMaxPriceChange={setMaxPrice}
              resultCount={filtered.length}
            />
            <div className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-soft mb-4">
                Sort by
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="w-full border border-line px-4 py-3 text-sm"
              >
                {Object.entries(SORT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="container-page py-4 border-t border-line">
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full bg-ink text-bg py-3 text-sm font-medium"
            >
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
