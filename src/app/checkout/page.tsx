"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { products } from "@/lib/data/products";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { Check, Lock } from "lucide-react";

export default function CheckoutPage() {
  const { lines, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const shipping = subtotal === 0 ? 0 : subtotal >= 75 ? 0 : 8;
  const total = subtotal + shipping;

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlacing(true);
    setTimeout(() => {
      setOrderNumber(`NC-${Math.floor(100000 + Math.random() * 899999)}`);
      setPlaced(true);
      clearCart();
      setPlacing(false);
    }, 900);
  }

  if (placed) {
    return (
      <div className="container-page py-24 flex flex-col items-center text-center gap-4 max-w-md mx-auto">
        <div className="h-14 w-14 rounded-full bg-accent2-soft flex items-center justify-center">
          <Check className="text-accent2" size={26} />
        </div>
        <p className="font-display text-3xl">Order placed</p>
        <p className="text-ink-soft text-sm">
          Thanks for your order. A confirmation has been sent to your email. Your order number is{" "}
          <span className="font-mono text-ink">{orderNumber}</span>.
        </p>
        <div className="flex gap-3 mt-4">
          <Link href="/account"><Button variant="outline">View orders</Button></Link>
          <Link href="/shop"><Button>Continue shopping</Button></Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-page py-24 flex flex-col items-center text-center gap-4">
        <p className="font-display text-3xl">Nothing to check out</p>
        <p className="text-ink-soft text-sm">Your cart is empty right now.</p>
        <Link href="/shop"><Button>Browse shop</Button></Link>
      </div>
    );
  }

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="font-display text-4xl md:text-5xl tracking-tight mb-10">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid md:grid-cols-[1fr_360px] gap-12">
        <div className="flex flex-col gap-12">
          <section>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-ink-soft mb-5">
              1. Contact
            </h2>
            <Input label="Email" type="email" required placeholder="you@example.com" />
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-ink-soft mb-5">
              2. Shipping address
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Full name" required placeholder="Jordan Lee" />
              <Input label="Phone" required placeholder="+1 555 010 1234" />
              <div className="sm:col-span-2">
                <Input label="Address" required placeholder="123 Market Street" />
              </div>
              <Input label="City" required placeholder="San Francisco" />
              <Input label="State / Province" required placeholder="CA" />
              <Input label="Postal code" required placeholder="94103" />
              <Input label="Country" required placeholder="United States" />
            </div>
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-ink-soft mb-5">
              3. Payment
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Input label="Card number" required placeholder="4242 4242 4242 4242" inputMode="numeric" />
              </div>
              <Input label="Expiry" required placeholder="MM / YY" />
              <Input label="CVC" required placeholder="123" inputMode="numeric" />
            </div>
            <p className="flex items-center gap-2 text-xs text-ink-faint mt-4">
              <Lock size={12} /> This is a demo checkout — no payment is processed and no data is stored.
            </p>
          </section>
        </div>

        <div className="bg-surface p-6 md:p-8 h-fit sticky top-24">
          <h2 className="font-display text-xl mb-6">Order summary</h2>
          <ul className="flex flex-col gap-4 mb-6">
            {lines.map((line) => {
              const product = products.find((p) => p.id === line.productId);
              if (!product) return null;
              return (
                <li key={`${line.productId}-${line.variantId}`} className="flex gap-3">
                  <div className="relative h-14 w-12 flex-shrink-0 bg-bg overflow-hidden">
                    <Image src={product.images[0]} alt={product.name} fill sizes="48px" className="object-cover" />
                    <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-ink text-bg text-[10px] font-mono flex items-center justify-center">
                      {line.quantity}
                    </span>
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <span className="text-sm">{product.name}</span>
                    <span className="text-sm font-mono">{formatPrice(product.price * line.quantity)}</span>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-col gap-3 text-sm border-t border-line pt-4">
            <div className="flex justify-between">
              <span className="text-ink-soft">Subtotal</span>
              <span className="font-mono">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-soft">Shipping</span>
              <span className="font-mono">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="border-t border-line pt-3 flex justify-between font-medium">
              <span>Total</span>
              <span className="font-mono">{formatPrice(total)}</span>
            </div>
          </div>
          <Button type="submit" className="w-full mt-6" disabled={placing}>
            {placing ? "Placing order…" : `Place order · ${formatPrice(total)}`}
          </Button>
        </div>
      </form>
    </div>
  );
}
