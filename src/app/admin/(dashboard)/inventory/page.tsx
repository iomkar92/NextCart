import { createClient } from "@/lib/supabase/server";
import { updateInventory } from "./actions";

export default async function InventoryPage() {
  const supabase = createClient();
  const { data: products } = await supabase
    .from("products")
    .select("id, name, sku, inventory(quantity, low_stock_threshold)")
    .order("name");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Inventory</h1>
        <p className="text-sm text-neutral-500">Stock levels across all products.</p>
      </div>

      <div className="table-shell">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Low-stock threshold</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {(products ?? []).map((p: any) => {
              const inv = Array.isArray(p.inventory) ? p.inventory[0] : p.inventory;
              return (
                <tr key={p.id}>
                  <td className="p-3 font-medium">{p.name}</td>
                  <td className="p-3 text-neutral-500">{p.sku}</td>
                  <td colSpan={3} className="p-3">
                    <form
                      action={updateInventory.bind(null, p.id)}
                      className="flex items-center gap-3"
                    >
                      <input
                        className="input w-24"
                        name="quantity"
                        type="number"
                        min="0"
                        defaultValue={inv?.quantity ?? 0}
                      />
                      <input
                        className="input w-24"
                        name="low_stock_threshold"
                        type="number"
                        min="0"
                        defaultValue={inv?.low_stock_threshold ?? 5}
                      />
                      <button type="submit" className="btn-secondary">Save</button>
                      {inv && inv.quantity <= inv.low_stock_threshold && (
                        <span className="text-xs font-medium text-orange-600">Low stock</span>
                      )}
                    </form>
                  </td>
                </tr>
              );
            })}
            {(products ?? []).length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center text-sm text-neutral-500">
                  No products yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
