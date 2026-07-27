import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  paid: "bg-blue-100 text-blue-800",
  fulfilled: "bg-green-100 text-green-800",
  cancelled: "bg-gray-100 text-gray-600",
  refunded: "bg-red-100 text-red-700",
};

export default async function OrdersPage() {
  const supabase = createClient();
  const { data: orders } = await supabase
    .from("orders")
    .select("id, contact_email, status, total, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Orders</h1>
        <p className="text-sm text-neutral-500">{orders?.length ?? 0} total</p>
      </div>

      <div className="table-shell">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
            <tr>
              <th className="p-3">Order</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Date</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {(orders ?? []).map((o) => (
              <tr key={o.id}>
                <td className="p-3 font-mono text-xs">
                  <Link href={`/admin/orders/${o.id}`} className="hover:underline">
                    {o.id.slice(0, 8)}
                  </Link>
                </td>
                <td className="p-3">{o.contact_email ?? "Guest"}</td>
                <td className="p-3 text-neutral-500">{new Date(o.created_at).toLocaleDateString()}</td>
                <td className="p-3 font-medium">${Number(o.total).toFixed(2)}</td>
                <td className="p-3">
                  <span className={"rounded-full px-2 py-0.5 text-xs capitalize " + (statusColors[o.status] ?? "")}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
            {(orders ?? []).length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center text-sm text-neutral-500">
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
