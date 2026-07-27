import "./admin.css";

// Intentionally minimal — no auth check here, because /admin/login also
// lives under this segment and must stay reachable when signed out.
// The actual auth + admin-role gate lives in app/admin/(dashboard)/layout.tsx.
//
// admin.css is imported ONLY here, and the "admin-shell" class scopes the
// CMS's background/text colors to this subtree, so nothing here affects
// the rest of your storefront.
export default function AdminSegmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="admin-shell">{children}</div>;
}
