"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCatalog } from "@/context/CatalogContext";
import PriceTag from "@/components/product/PriceTag";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { lines, updateQuantity, removeLine, subtotal } = useCart();
  const { getProductById } = useCatalog();

  const shipping = subtotal === 0 ? 0 : subtotal >= 75 ? 0 : 8;
  const total = subtotal + shipping;

  if (lines.length === 0) {
    return (
      <div className="container-page py-24 flex flex-col items-center text-center gap-4">
        <p className="font-display text-3xl">Your cart is empty</p>
        <p className="text-ink-soft text-sm max-w-sm">
          Looks like you haven&apost added anything yet. Explore the shop to find something worth
          keeping.
        </p>
        <Link href="/shop" className="mt-2">
          <Button>Browse shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-10 md:py-14">
      <Link href="/shop" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest2 text-ink-soft hover:text-ink mb-8">
        <ArrowLeft size={14} /> Continue shopping
      </Link>

      <h1 className="font-display text-4xl md:text-5xl tracking-tight mb-10">Your cart</h1>

      <div className="grid md:grid-cols-[1fr_340px] gap-12">
        <ul className="flex flex-col divide-y divide-line">
          {lines.map((line) => {
            const product = getProductById(line.productId);
            if (!product) return null;
            const variant = product.variants.find((v) => v.id === line.variantId);

            return (
              <li key={`${line.productId}-${line.variantId}`} className="py-6 flex gap-5">
                <Link href={`/product/${product.slug}`} className="relative h-32 w-24 flex-shrink-0 bg-surface overflow-hidden">
                  <Image src={product.images[0]} alt={product.name} fill sizes="96px" className="object-cover" />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={`/product/${product.slug}`} className="font-medium hover:text-signal transition-colors">
                        {product.name}
                      </Link>
                      {variant && <p className="text-xs text-ink-soft font-mono mt-1">{variant.label}</p>}
                      <p className="text-xs text-ink-faint font-mono mt-1">{product.sku}</p>
                    </div>
                    <button
                      aria-label="Remove item"
                      onClick={() => removeLine(line.productId, line.variantId)}
                      className="text-ink-faint hover:text-signal p-1"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-line">
                      <button
                        aria-label="Decrease quantity"
                        className="p-2 hover:bg-surface"
                        onClick={() => updateQuantity(line.productId, line.variantId, line.quantity - 1)}
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-10 text-center text-sm font-mono">{line.quantity}</span>
                      <button
                        aria-label="Increase quantity"
                        className="p-2 hover:bg-surface"
                        onClick={() => updateQuantity(line.productId, line.variantId, line.quantity + 1)}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <PriceTag price={product.price * line.quantity} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="bg-surface p-6 md:p-8 h-fit sticky top-24">
          <h2 className="font-display text-xl mb-6">Order summary</h2>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-soft">Subtotal</span>
              <span className="font-mono">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-soft">Shipping</span>
              <span className="font-mono">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            {subtotal < 75 && subtotal > 0 && (
              <p className="text-xs text-ink-faint">
                Add {formatPrice(75 - subtotal)} more for free shipping.
              </p>
            )}
            <div className="border-t border-line pt-3 flex justify-between font-medium">
              <span>Total</span>
              <span className="font-mono">{formatPrice(total)}</span>
            </div>
          </div>
          <Link href="/checkout">
            <Button className="w-full mt-6">Proceed to checkout</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
