import { createClient } from "@/lib/supabase/server";
import { createProduct } from "../actions";

export default async function NewProductPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const supabase = createClient();
  const { data: categories } = await supabase.from("categories").select("id, name").order("name");

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-xl font-semibold">New product</h1>

      {searchParams.error && (
        <p className="rounded-md border border-orange-600/40 bg-orange-600/5 px-3 py-2 text-sm text-orange-600">
          {searchParams.error}
        </p>
      )}

      <form action={createProduct} className="card space-y-4">
        <div>
          <label className="label" htmlFor="name">Name</label>
          <input className="input" id="name" name="name" required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="sku">SKU</label>
            <input className="input" id="sku" name="sku" required placeholder="NC-0011" />
          </div>
          <div>
            <label className="label" htmlFor="category_id">Category</label>
            <select className="input" id="category_id" name="category_id">
              <option value="">None</option>
              {(categories ?? []).map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="label" htmlFor="price">Price</label>
            <input className="input" id="price" name="price" type="number" step="0.01" min="0" required />
          </div>
          <div>
            <label className="label" htmlFor="compare_at_price">Compare-at price</label>
            <input className="input" id="compare_at_price" name="compare_at_price" type="number" step="0.01" min="0" />
          </div>
          <div>
            <label className="label" htmlFor="initial_quantity">Starting stock</label>
            <input className="input" id="initial_quantity" name="initial_quantity" type="number" min="0" defaultValue={0} />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="status">Status</label>
          <select className="input" id="status" name="status" defaultValue="draft">
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div>
          <label className="label" htmlFor="images">Image URLs (comma-separated)</label>
          <input className="input" id="images" name="images" placeholder="https://..., https://..." />
        </div>

        <div>
          <label className="label" htmlFor="description">Description</label>
          <textarea className="input" id="description" name="description" rows={4} />
        </div>

        <button type="submit" className="btn-primary">Create product</button>
      </form>
    </div>
  );
}
