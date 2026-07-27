"use client";

import { usePathname } from "next/navigation";

// Hides storefront chrome (header, footer, cart drawer) on /admin routes, which
// have their own layout. usePathname resolves during SSR too, so admin pages
// never render this chrome — no flash on load.
export default function HideOnAdmin({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
