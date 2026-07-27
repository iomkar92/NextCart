"use client";

import { useCart } from "@/context/CartContext";
import { useCatalog } from "@/context/CatalogContext";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus } from "lucide-react";
import PriceTag from "@/components/product/PriceTag";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { lines, isOpen, closeCart, updateQuantity, removeLine, subtotal } = useCart();
  const { getProductById } = useCatalog();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-ink/40 transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden
      />
      <aside
        role="dialog"
        aria-label="Cart"
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md bg-bg border-l border-line transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-line">
          <h2 className="font-display text-lg tracking-tight">
            Cart {lines.length > 0 && <span className="text-ink-faint font-mono text-sm">({lines.length})</span>}
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="p-2 hover:bg-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-16">
              <p className="font-display text-xl">Your cart is empty</p>
              <p className="text-sm text-ink-soft">Add something you&apos;ll actually use.</p>
              <Button variant="outline" size="sm" onClick={closeCart} className="mt-2">
                <Link href="/shop">Browse shop</Link>
              </Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-6">
              {lines.map((line) => {
                const product = getProductById(line.productId);
                if (!product) return null;
                const variant = product.variants.find((v) => v.id === line.variantId);
                return (
                  <li key={`${line.productId}-${line.variantId}`} className="flex gap-4">
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={closeCart}
                      className="relative h-24 w-20 flex-shrink-0 bg-surface overflow-hidden"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={closeCart}
                          className="text-sm font-medium hover:text-signal transition-colors"
                        >
                          {product.name}
                        </Link>
                        {variant && (
                          <p className="text-xs text-ink-soft font-mono mt-0.5">{variant.label}</p>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-line">
                          <button
                            aria-label="Decrease quantity"
                            className="p-1.5 hover:bg-surface"
                            onClick={() =>
                              updateQuantity(line.productId, line.variantId, line.quantity - 1)
                            }
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-xs font-mono">{line.quantity}</span>
                          <button
                            aria-label="Increase quantity"
                            className="p-1.5 hover:bg-surface"
                            onClick={() =>
                              updateQuantity(line.productId, line.variantId, line.quantity + 1)
                            }
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <PriceTag price={product.price * line.quantity} size="sm" />
                      </div>
                    </div>
                    <button
                      aria-label="Remove item"
                      onClick={() => removeLine(line.productId, line.variantId)}
                      className="self-start p-1 text-ink-faint hover:text-signal"
                    >
                      <X size={14} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-line px-6 py-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest2 text-ink-soft">
                Subtotal
              </span>
              <span className="font-mono text-base">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-ink-faint">Shipping and taxes calculated at checkout.</p>
            <Link href="/checkout" onClick={closeCart}>
              <Button className="w-full">Checkout</Button>
            </Link>
            <Link href="/cart" onClick={closeCart} className="text-center text-xs underline text-ink-soft">
              View full cart
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
