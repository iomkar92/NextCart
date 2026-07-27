"use client";

import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCatalog } from "@/context/CatalogContext";
import ProductGrid from "@/components/product/ProductGrid";
import Button from "@/components/ui/Button";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const { products } = useCatalog();
  const items = products.filter((p) => ids.includes(p.id));

  return (
    <div className="container-page py-10 md:py-14">
      <span className="font-mono text-xs uppercase tracking-widest2 text-signal">Saved</span>
      <h1 className="font-display text-4xl md:text-5xl tracking-tight mt-1 mb-10">Your wishlist</h1>

      {items.length === 0 ? (
        <div className="py-16 flex flex-col items-center text-center gap-4">
          <p className="font-display text-2xl">Nothing saved yet</p>
          <p className="text-ink-soft text-sm max-w-sm">
            Tap the heart on any product to save it here for later.
          </p>
          <Link href="/shop">
            <Button>Browse shop</Button>
          </Link>
        </div>
      ) : (
        <ProductGrid products={items} />
      )}
    </div>
  );
}
