import Link from "next/link";
import { signOut } from "@/app/admin/login/actions";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/discounts", label: "Discounts" },
];

export function Sidebar({ userLabel }: { userLabel: string }) {
  return (
    <aside className="flex h-screen w-56 shrink-0 flex-col border-r border-neutral-200 bg-white px-4 py-6">
      <div className="mb-8 px-2">
        <p className="text-xs uppercase tracking-widest text-neutral-500">NextCart</p>
        <p className="text-lg font-semibold">CMS</p>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-md px-3 py-2 text-sm text-neutral-900/80 hover:bg-neutral-50 hover:text-neutral-900"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-neutral-200 pt-4">
        <p className="truncate px-2 text-xs text-neutral-500">{userLabel}</p>
        <form action={signOut}>
          <button className="mt-2 w-full rounded-md px-3 py-2 text-left text-sm text-neutral-900/80 hover:bg-neutral-50 hover:text-neutral-900">
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
