import { createClient } from "@/lib/supabase/server";
import { setRole } from "./actions";

export default async function CustomersPage() {
  const supabase = createClient();
  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Customers &amp; users</h1>
        <p className="text-sm text-neutral-500">Everyone with an account, including admins.</p>
      </div>

      <div className="table-shell">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Joined</th>
              <th className="p-3">Role</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {(profiles ?? []).map((p) => (
              <tr key={p.id}>
                <td className="p-3 font-medium">{p.full_name || "—"}</td>
                <td className="p-3 text-neutral-500">{new Date(p.created_at).toLocaleDateString()}</td>
                <td className="p-3 capitalize">{p.role}</td>
                <td className="p-3 text-right">
                  <form action={setRole.bind(null, p.id, p.role === "admin" ? "customer" : "admin")}>
                    <button type="submit" className="text-xs text-neutral-900 underline">
                      {p.role === "admin" ? "Revoke admin" : "Make admin"}
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {(profiles ?? []).length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-sm text-neutral-500">
                  No accounts yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
