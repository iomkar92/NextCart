import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { deleteProduct } from "./actions";
import { ConfirmSubmit } from "@/components/ConfirmSubmit";

export default async function ProductsPage() {
  const supabase = createClient();
  const { data: products } = await supabase
    .from("products")
    .select("id, name, sku, price, status, categories(name), inventory(quantity)")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Products</h1>
          <p className="text-sm text-neutral-500">{products?.length ?? 0} total</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary">
          New product
        </Link>
      </div>

      <div className="table-shell">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {(products ?? []).map((p: any) => (
              <tr key={p.id}>
                <td className="p-3 font-medium">
                  <Link href={`/admin/products/${p.id}`} className="hover:underline">
                    {p.name}
                  </Link>
                </td>
                <td className="p-3 text-neutral-500">{p.sku}</td>
                <td className="p-3">{p.categories?.name ?? "—"}</td>
                <td className="p-3">${Number(p.price).toFixed(2)}</td>
                <td className="p-3">{p.inventory?.[0]?.quantity ?? p.inventory?.quantity ?? "—"}</td>
                <td className="p-3">
                  <span
                    className={
                      "rounded-full px-2 py-0.5 text-xs capitalize " +
                      (p.status === "active"
                        ? "bg-green-100 text-green-800"
                        : p.status === "draft"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-600")
                    }
                  >
                    {p.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  <form action={deleteProduct.bind(null, p.id)}>
                    <ConfirmSubmit
                      label="Delete"
                      confirmMessage={`Delete ${p.name}? This can't be undone.`}
                      className="text-xs text-orange-600 hover:underline"
                    />
                  </form>
                </td>
              </tr>
            ))}
            {(products ?? []).length === 0 && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-sm text-neutral-500">
                  No products yet. Create your first one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
