import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateProduct } from "../actions";
import { updateInventory } from "../../inventory/actions";

export default async function EditProductPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const supabase = createClient();

  const [{ data: product }, { data: categories }, { data: inventory }] = await Promise.all([
    supabase.from("products").select("*").eq("id", params.id).single(),
    supabase.from("categories").select("id, name").order("name"),
    supabase.from("inventory").select("*").eq("product_id", params.id).single(),
  ]);

  if (!product) notFound();

  const updateProductWithId = updateProduct.bind(null, product.id);

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-xl font-semibold">Edit product</h1>

      {searchParams.error && (
        <p className="rounded-md border border-orange-600/40 bg-orange-600/5 px-3 py-2 text-sm text-orange-600">
          {searchParams.error}
        </p>
      )}

      <form action={updateProductWithId} className="card space-y-4">
        <div>
          <label className="label" htmlFor="name">Name</label>
          <input className="input" id="name" name="name" defaultValue={product.name} required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="sku">SKU</label>
            <input className="input" id="sku" name="sku" defaultValue={product.sku} required />
          </div>
          <div>
            <label className="label" htmlFor="category_id">Category</label>
            <select className="input" id="category_id" name="category_id" defaultValue={product.category_id ?? ""}>
              <option value="">None</option>
              {(categories ?? []).map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="price">Price</label>
            <input className="input" id="price" name="price" type="number" step="0.01" min="0" defaultValue={product.price} required />
          </div>
          <div>
            <label className="label" htmlFor="compare_at_price">Compare-at price</label>
            <input className="input" id="compare_at_price" name="compare_at_price" type="number" step="0.01" min="0" defaultValue={product.compare_at_price ?? ""} />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="status">Status</label>
          <select className="input" id="status" name="status" defaultValue={product.status}>
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div>
          <label className="label" htmlFor="images">Image URLs (comma-separated)</label>
          <input className="input" id="images" name="images" defaultValue={(product.images ?? []).join(", ")} />
        </div>

        <div>
          <label className="label" htmlFor="description">Description</label>
          <textarea className="input" id="description" name="description" rows={4} defaultValue={product.description ?? ""} />
        </div>

        <button type="submit" className="btn-primary">Save changes</button>
      </form>

      <div className="card">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">Inventory</h2>
        <form action={updateInventory.bind(null, product.id)} className="flex items-end gap-4">
          <div>
            <label className="label" htmlFor="quantity">Quantity in stock</label>
            <input className="input" id="quantity" name="quantity" type="number" min="0" defaultValue={inventory?.quantity ?? 0} />
          </div>
          <div>
            <label className="label" htmlFor="low_stock_threshold">Low-stock alert below</label>
            <input className="input" id="low_stock_threshold" name="low_stock_threshold" type="number" min="0" defaultValue={inventory?.low_stock_threshold ?? 5} />
          </div>
          <button type="submit" className="btn-secondary">Update stock</button>
        </form>
      </div>
    </div>
  );
}
