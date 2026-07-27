import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateOrderStatus } from "../actions";

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();

  const [{ data: order }, { data: items }] = await Promise.all([
    supabase.from("orders").select("*, profiles(full_name)").eq("id", params.id).single(),
    supabase.from("order_items").select("*").eq("order_id", params.id),
  ]);

  if (!order) notFound();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Order {order.id.slice(0, 8)}</h1>
        <p className="text-sm text-neutral-500">
          Placed {new Date(order.created_at).toLocaleString()}
        </p>
      </div>

      <div className="card space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="label">Customer</p>
            <p>{order.profiles?.full_name ?? order.contact_email ?? "Guest"}</p>
          </div>
          <div>
            <p className="label">Contact email</p>
            <p>{order.contact_email ?? "—"}</p>
          </div>
        </div>

        {order.shipping_address && (
          <div>
            <p className="label">Shipping address</p>
            <pre className="whitespace-pre-wrap rounded-md bg-neutral-50 p-3 text-xs">
              {JSON.stringify(order.shipping_address, null, 2)}
            </pre>
          </div>
        )}

        <form action={updateOrderStatus.bind(null, order.id)} className="flex items-end gap-3">
          <div>
            <label className="label" htmlFor="status">Status</label>
            <select className="input" id="status" name="status" defaultValue={order.status}>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="fulfilled">Fulfilled</option>
              <option value="cancelled">Cancelled</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
          <button type="submit" className="btn-primary">Update status</button>
        </form>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">Items</h2>
        <div className="table-shell divide-y divide-neutral-200">
          {(items ?? []).map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 text-sm">
              <div>
                <p className="font-medium">{item.product_name}</p>
                <p className="text-neutral-500">{item.sku} · qty {item.quantity}</p>
              </div>
              <p className="font-medium">${(item.unit_price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card space-y-2 text-sm">
        <div className="flex justify-between"><span className="text-neutral-500">Subtotal</span><span>${Number(order.subtotal).toFixed(2)}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Discount</span><span>-${Number(order.discount_total).toFixed(2)}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Shipping</span><span>${Number(order.shipping_total).toFixed(2)}</span></div>
        <div className="flex justify-between border-t border-neutral-200 pt-2 font-medium"><span>Total</span><span>${Number(order.total).toFixed(2)}</span></div>
      </div>
    </div>
  );
}
