"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search as SearchIcon, X } from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import ProductGrid from "@/components/product/ProductGrid";

export default function SearchPageClient() {
  const searchParams = useSearchParams();
  const { categories, searchProducts } = useCatalog();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const results = useMemo(() => searchProducts(query), [query, searchProducts]);

  return (
    <div className="container-page py-10 md:py-14">
      <div className="relative max-w-xl">
        <SearchIcon
          size={18}
          className="absolute left-0 top-1/2 -translate-y-1/2 text-ink-faint"
        />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, categories, tags…"
          className="w-full bg-transparent border-b border-line focus:border-ink pl-8 pr-8 py-4 font-display text-2xl md:text-3xl tracking-tight placeholder:text-ink-faint focus:outline-none transition-colors"
        />
        {query && (
          <button
            aria-label="Clear search"
            onClick={() => setQuery("")}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {!query && (
        <div className="mt-8 flex flex-wrap gap-2">
          <span className="text-xs font-mono uppercase tracking-widest2 text-ink-faint mr-2 self-center">
            Try
          </span>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setQuery(c.name)}
              className="text-sm px-3 py-1.5 border border-line hover:border-ink transition-colors"
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      <div className="mt-12">
        {query && (
          <p className="text-sm text-ink-soft mb-8">
            {results.length} result{results.length !== 1 ? "s" : ""} for “{query}”
          </p>
        )}
        {query && <ProductGrid products={results} />}
      </div>
    </div>
  );
}
