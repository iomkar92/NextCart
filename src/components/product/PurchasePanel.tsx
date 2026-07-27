"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import Button from "@/components/ui/Button";
import { Minus, Plus, Heart, Check } from "lucide-react";
import clsx from "clsx";

export default function PurchasePanel({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(
    product.variants.find((v) => v.inStock)?.id ?? product.variants[0]?.id
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();

  const selectedVariant = product.variants.find((v) => v.id === variantId);
  const canAdd = selectedVariant?.inStock ?? false;

  function handleAdd() {
    if (!variantId || !canAdd) return;
    addItem(product, variantId, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <div className="flex flex-col gap-6">
      {product.variants.length > 1 && (
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-soft mb-3">
            {product.categorySlug === "wearables" && product.name.includes("Ring")
              ? "Size"
              : "Style"}
          </p>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                disabled={!v.inStock}
                onClick={() => setVariantId(v.id)}
                className={clsx(
                  "px-4 py-2 text-sm border transition-colors relative",
                  variantId === v.id
                    ? "border-ink bg-ink text-bg"
                    : "border-line text-ink hover:border-ink",
                  !v.inStock && "opacity-40 cursor-not-allowed line-through"
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        <div className="flex items-center border border-line">
          <button
            aria-label="Decrease quantity"
            className="p-3 hover:bg-surface"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Minus size={14} />
          </button>
          <span className="w-10 text-center font-mono text-sm">{quantity}</span>
          <button
            aria-label="Increase quantity"
            className="p-3 hover:bg-surface"
            onClick={() => setQuantity((q) => q + 1)}
          >
            <Plus size={14} />
          </button>
        </div>

        <Button
          size="lg"
          className="flex-1"
          disabled={!canAdd}
          onClick={handleAdd}
        >
          {justAdded ? (
            <>
              <Check size={16} /> Added
            </>
          ) : canAdd ? (
            "Add to cart"
          ) : (
            "Out of stock"
          )}
        </Button>

        <button
          aria-label={has(product.id) ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggle(product.id)}
          className="p-4 border border-line hover:border-ink transition-colors"
        >
          <Heart
            size={18}
            className={has(product.id) ? "fill-signal text-signal" : "text-ink"}
          />
        </button>
      </div>

      <p className="text-xs text-ink-faint">
        {product.stock > 10
          ? "In stock, ships in 1–2 business days."
          : product.stock > 0
          ? `Only ${product.stock} left — ships in 1–2 business days.`
          : "Currently out of stock."}
      </p>
    </div>
  );
}
