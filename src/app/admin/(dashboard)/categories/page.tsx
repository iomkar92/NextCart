import { createClient } from "@/lib/supabase/server";
import { createCategory, updateCategory, deleteCategory } from "./actions";
import { ConfirmSubmit } from "@/components/ConfirmSubmit";

export default async function CategoriesPage() {
  const supabase = createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-xl font-semibold">Categories</h1>
        <p className="text-sm text-neutral-500">Shown as filters on the storefront.</p>
      </div>

      <div className="table-shell divide-y divide-neutral-200">
        {(categories ?? []).map((c) => (
          <details key={c.id} className="group p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm">
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-neutral-500">/{c.slug}</p>
              </div>
              <span className="text-xs text-neutral-500 group-open:hidden">Edit</span>
            </summary>

            <div className="mt-4 space-y-3">
              <form action={updateCategory.bind(null, c.id)} className="space-y-3">
                <div>
                  <label className="label">Name</label>
                  <input className="input" name="name" defaultValue={c.name} required />
                </div>
                <div>
                  <label className="label">Description</label>
                  <input className="input" name="description" defaultValue={c.description ?? ""} />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="btn-secondary">Save</button>
                </div>
              </form>
              <form action={deleteCategory.bind(null, c.id)}>
                <ConfirmSubmit
                  label="Delete category"
                  confirmMessage={`Delete ${c.name}? Products in this category will become uncategorized.`}
                  className="text-xs text-orange-600 hover:underline"
                />
              </form>
            </div>
          </details>
        ))}
        {(categories ?? []).length === 0 && (
          <p className="p-4 text-sm text-neutral-500">No categories yet.</p>
        )}
      </div>

      <div className="card">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Add category
        </h2>
        <form action={createCategory} className="flex items-end gap-4">
          <div className="flex-1">
            <label className="label" htmlFor="name">Name</label>
            <input className="input" id="name" name="name" required />
          </div>
          <div className="flex-1">
            <label className="label" htmlFor="description">Description</label>
            <input className="input" id="description" name="description" />
          </div>
          <button type="submit" className="btn-primary">Add</button>
        </form>
      </div>
    </div>
  );
}
