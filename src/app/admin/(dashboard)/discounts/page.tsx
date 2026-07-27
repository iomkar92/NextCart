import { createClient } from "@/lib/supabase/server";
import { createDiscount, toggleDiscount, deleteDiscount } from "./actions";
import { ConfirmSubmit } from "@/components/ConfirmSubmit";

export default async function DiscountsPage() {
  const supabase = createClient();
  const { data: discounts } = await supabase
    .from("discounts")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-xl font-semibold">Discounts</h1>
        <p className="text-sm text-neutral-500">Promo codes customers can apply at checkout.</p>
      </div>

      <div className="table-shell">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
            <tr>
              <th className="p-3">Code</th>
              <th className="p-3">Value</th>
              <th className="p-3">Uses</th>
              <th className="p-3">Active</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {(discounts ?? []).map((d) => (
              <tr key={d.id}>
                <td className="p-3 font-mono font-medium">{d.code}</td>
                <td className="p-3">{d.type === "percentage" ? `${d.value}%` : `$${Number(d.value).toFixed(2)}`}</td>
                <td className="p-3 text-neutral-500">
                  {d.used_count}{d.max_uses ? ` / ${d.max_uses}` : ""}
                </td>
                <td className="p-3">
                  <form action={toggleDiscount.bind(null, d.id, !d.active)}>
                    <button
                      type="submit"
                      className={
                        "rounded-full px-2 py-0.5 text-xs " +
                        (d.active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600")
                      }
                    >
                      {d.active ? "Active" : "Inactive"}
                    </button>
                  </form>
                </td>
                <td className="p-3 text-right">
                  <form action={deleteDiscount.bind(null, d.id)}>
                    <ConfirmSubmit
                      label="Delete"
                      confirmMessage={`Delete discount code ${d.code}?`}
                      className="text-xs text-orange-600 hover:underline"
                    />
                  </form>
                </td>
              </tr>
            ))}
            {(discounts ?? []).length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center text-sm text-neutral-500">
                  No discount codes yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
          New discount code
        </h2>
        <form action={createDiscount} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="code">Code</label>
              <input className="input" id="code" name="code" placeholder="AUTUMN10" required />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="label" htmlFor="type">Type</label>
                <select className="input" id="type" name="type" defaultValue="percentage">
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed ($)</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="value">Value</label>
                <input className="input" id="value" name="value" type="number" step="0.01" min="0" required />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label" htmlFor="max_uses">Max uses</label>
              <input className="input" id="max_uses" name="max_uses" type="number" min="1" placeholder="Unlimited" />
            </div>
            <div>
              <label className="label" htmlFor="starts_at">Starts</label>
              <input className="input" id="starts_at" name="starts_at" type="date" />
            </div>
            <div>
              <label className="label" htmlFor="ends_at">Ends</label>
              <input className="input" id="ends_at" name="ends_at" type="date" />
            </div>
          </div>
          <button type="submit" className="btn-primary">Create discount</button>
        </form>
      </div>
    </div>
  );
}
