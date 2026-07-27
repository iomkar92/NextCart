import { createClient } from "@/lib/supabase/server";

async function getStats() {
  const supabase = createClient();

  const [{ count: productCount }, { count: orderCount }, { count: customerCount }, { data: lowStock }] =
    await Promise.all([
      supabase.from("products").select("*", { count: "exact", head: true }),
      supabase.from("orders").select("*", { count: "exact", head: true }),
      supabase.from("profiles").select("*", { count: "exact", head: true }).eq("role", "customer"),
      supabase
        .from("inventory")
        .select("product_id, quantity, low_stock_threshold, products(name, sku)")
        .order("quantity", { ascending: true })
        .limit(5),
    ]);

  const { data: recentOrders } = await supabase
    .from("orders")
    .select("id, status, total, created_at, contact_email")
    .order("created_at", { ascending: false })
    .limit(5);

  return {
    productCount: productCount ?? 0,
    orderCount: orderCount ?? 0,
    customerCount: customerCount ?? 0,
    lowStock: lowStock ?? [],
    recentOrders: recentOrders ?? [],
  };
}

export default async function DashboardPage() {
  const { productCount, orderCount, customerCount, lowStock, recentOrders } = await getStats();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-neutral-500">An overview of the store.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card">
          <p className="label">Products</p>
          <p className="text-2xl font-semibold">{productCount}</p>
        </div>
        <div className="card">
          <p className="label">Orders</p>
          <p className="text-2xl font-semibold">{orderCount}</p>
        </div>
        <div className="card">
          <p className="label">Customers</p>
          <p className="text-2xl font-semibold">{customerCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Recent orders
          </h2>
          <div className="table-shell divide-y divide-neutral-200">
            {recentOrders.length === 0 && (
              <p className="p-4 text-sm text-neutral-500">No orders yet.</p>
            )}
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 text-sm">
                <div>
                  <p className="font-medium">{order.contact_email || "Guest"}</p>
                  <p className="text-neutral-500">{new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">${Number(order.total).toFixed(2)}</p>
                  <p className="text-neutral-500 capitalize">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Low stock
          </h2>
          <div className="table-shell divide-y divide-neutral-200">
            {lowStock.length === 0 && (
              <p className="p-4 text-sm text-neutral-500">No inventory tracked yet.</p>
            )}
            {lowStock.map((item: any) => (
              <div key={item.product_id} className="flex items-center justify-between p-4 text-sm">
                <div>
                  <p className="font-medium">{item.products?.name}</p>
                  <p className="text-neutral-500">{item.products?.sku}</p>
                </div>
                <p className={item.quantity <= item.low_stock_threshold ? "font-medium text-orange-600" : "font-medium"}>
                  {item.quantity} left
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
