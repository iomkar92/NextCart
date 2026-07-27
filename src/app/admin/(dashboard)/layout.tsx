import { redirect } from "next/navigation";
import { createClient, getCurrentProfile } from "@/lib/supabase/server";
import { Sidebar } from "@/components/Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const profile = await getCurrentProfile();

  if (!profile || profile.role !== "admin") {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="card max-w-md text-center">
          <h1 className="text-lg font-semibold">No admin access</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Your account ({user.email}) isn&apos;t an admin yet. Ask an
            existing admin to promote you, or run the SQL snippet in{" "}
            <code className="text-xs">supabase/migrations/0002_make_admin.sql</code>.
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="flex">
      <Sidebar userLabel={profile.full_name || user.email || "Admin"} />
      <div className="flex-1 px-8 py-8">{children}</div>
    </div>
  );
}
