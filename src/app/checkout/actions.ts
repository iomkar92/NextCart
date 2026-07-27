"use server";

import { createClient } from "@/lib/supabase/server";

export type CheckoutLine = {
  productId: string;
  variantId: string;
  quantity: number;
};

export type CheckoutContact = {
  email: string;
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type PlaceOrderResult =
  | { ok: true; orderId: string }
  | { ok: false; error: string; needsAuth?: boolean };

export async function placeOrder(
  lines: CheckoutLine[],
  contact: CheckoutContact
): Promise<PlaceOrderResult> {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false, error: "Please sign in to place your order.", needsAuth: true };
  }

  if (!lines.length) return { ok: false, error: "Your cart is empty." };

  // Re-price from the database — never trust client-supplied prices.
  const productIds = lines.map((l) => l.productId);
  const { data: products } = await supabase
    .from("products")
    .select("id, name, sku, price")
    .in("id", productIds);

  if (!products || products.length === 0) {
    return { ok: false, error: "Your cart items are no longer available." };
  }

  const items = lines
    .map((line) => {
      const product = products.find((p) => p.id === line.productId);
      if (!product) return null;
      return {
        product_id: product.id,
        product_name: product.name,
        sku: product.sku,
        unit_price: Number(product.price),
        quantity: line.quantity,
      };
    })
    .filter((it): it is NonNullable<typeof it> => it !== null);

  if (!items.length) {
    return { ok: false, error: "Your cart items are no longer available." };
  }

  const subtotal = items.reduce((sum, it) => sum + it.unit_price * it.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 8;
  const total = subtotal + shipping;

  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      customer_id: user.id,
      status: "paid",
      subtotal,
      discount_total: 0,
      shipping_total: shipping,
      total,
      contact_email: contact.email || user.email,
      shipping_address: contact,
    })
    .select("id")
    .single();

  if (error || !order) {
    return { ok: false, error: error?.message ?? "Could not place your order." };
  }

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(items.map((it) => ({ ...it, order_id: order.id })));

  if (itemsError) {
    return { ok: false, error: itemsError.message };
  }

  return { ok: true, orderId: order.id };
}
