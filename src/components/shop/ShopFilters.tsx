"use client";

import { useCatalog } from "@/context/CatalogContext";
import clsx from "clsx";

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

type ShopFiltersProps = {
  activeCategory: string | null;
  onCategoryChange: (slug: string | null) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  maxPrice: number;
  priceCeiling: number;
  onMaxPriceChange: (value: number) => void;
  resultCount: number;
};

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  newest: "Newest",
};

export default function ShopFilters({
  activeCategory,
  onCategoryChange,
  sort,
  onSortChange,
  maxPrice,
  priceCeiling,
  onMaxPriceChange,
  resultCount,
}: ShopFiltersProps) {
  const { categories } = useCatalog();

  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center justify-between md:hidden">
        <span className="font-mono text-xs uppercase tracking-widest2 text-ink-soft">
          {resultCount} results
        </span>
      </div>

      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-soft mb-4">
          Category
        </p>
        <ul className="flex flex-wrap md:flex-col gap-2 md:gap-3">
          <li>
            <button
              onClick={() => onCategoryChange(null)}
              className={clsx(
                "text-sm px-3 py-1.5 md:px-0 md:py-0 border md:border-0 transition-colors",
                activeCategory === null
                  ? "bg-ink text-bg border-ink md:bg-transparent md:text-signal"
                  : "border-line text-ink-soft md:text-ink hover:text-signal"
              )}
            >
              All products
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => onCategoryChange(c.slug)}
                className={clsx(
                  "text-sm px-3 py-1.5 md:px-0 md:py-0 border md:border-0 transition-colors",
                  activeCategory === c.slug
                    ? "bg-ink text-bg border-ink md:bg-transparent md:text-signal"
                    : "border-line text-ink-soft md:text-ink hover:text-signal"
                )}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-soft mb-4">
          Max price: ${maxPrice}
        </p>
        <input
          type="range"
          min={0}
          max={priceCeiling}
          step={10}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          className="w-full accent-ink"
        />
      </div>

      <div className="hidden md:block">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-soft mb-4">
          Sort by
        </p>
        <ul className="flex flex-col gap-3">
          {Object.entries(SORT_LABELS).map(([value, label]) => (
            <li key={value}>
              <button
                onClick={() => onSortChange(value as SortOption)}
                className={clsx(
                  "text-sm transition-colors",
                  sort === value ? "text-signal" : "text-ink hover:text-signal"
                )}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export { SORT_LABELS };
