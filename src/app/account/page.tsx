import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AccountClient, { type AccountOrder } from "./AccountClient";

export const metadata = { title: "Account — NextCart" };

type OrderItemRow = {
  product_name: string;
  quantity: number;
  unit_price: number;
  products: { images: string[] } | { images: string[] }[] | null;
};

export default async function AccountPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/account");

  const [{ data: profile }, { data: orders }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
    supabase
      .from("orders")
      .select(
        "id, status, total, created_at, order_items(product_name, quantity, unit_price, products(images))"
      )
      .eq("customer_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const accountOrders: AccountOrder[] = ((orders as unknown as {
    id: string;
    status: string;
    total: number;
    created_at: string;
    order_items: OrderItemRow[] | null;
  }[]) ?? []).map((o) => ({
    id: o.id,
    date: o.created_at,
    status: o.status,
    total: Number(o.total),
    items: (o.order_items ?? []).map((it) => {
      const product = Array.isArray(it.products) ? it.products[0] : it.products;
      return {
        name: it.product_name,
        quantity: it.quantity,
        price: Number(it.unit_price),
        image: product?.images?.[0] ?? "",
      };
    }),
  }));

  return (
    <AccountClient
      orders={accountOrders}
      fullName={profile?.full_name ?? ""}
      email={user.email ?? ""}
    />
  );
}
