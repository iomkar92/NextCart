"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCatalog } from "@/context/CatalogContext";

export default function Header() {
  const { itemCount, openCart } = useCart();
  const { categories } = useCatalog();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NAV_LINKS = [
    { label: "Shop", href: "/shop" },
    ...categories.slice(0, 4).map((c) => ({ label: c.name, href: `/shop?category=${c.slug}` })),
  ];

  return (
    <header className="sticky top-0 z-30 bg-bg/95 backdrop-blur border-b border-line">
      <div className="hidden md:flex items-center justify-center gap-2 bg-ink text-bg font-mono text-[11px] uppercase tracking-widest2 py-2">
        <span>Free shipping over $75</span>
        <span className="text-ink-faint">·</span>
        <span>30-day returns</span>
      </div>

      <div className="container-page flex items-center justify-between h-16 md:h-20">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 -ml-2"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} />
          </button>
          <Link href="/" className="font-display text-2xl md:text-[26px] font-medium tracking-tight">
            NextCart<span className="text-signal">.</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest2 text-ink-soft">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <Link
            href="/search"
            aria-label="Search"
            className="p-2 hover:bg-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Search size={19} />
          </Link>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="p-2 hidden sm:inline-flex hover:bg-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Heart size={19} />
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="p-2 hidden sm:inline-flex hover:bg-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <User size={19} />
          </Link>
          <button
            aria-label="Open cart"
            onClick={openCart}
            className="relative p-2 hover:bg-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <ShoppingBag size={19} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-signal text-bg text-[10px] font-mono flex items-center justify-center">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-bg flex flex-col">
          <div className="flex items-center justify-between h-16 container-page">
            <span className="font-display text-2xl">NextCart<span className="text-signal">.</span></span>
            <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="p-2">
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-col gap-1 container-page pt-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 border-b border-line font-display text-2xl"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/account" onClick={() => setMobileOpen(false)} className="py-4 border-b border-line font-display text-2xl">
              Account
            </Link>
            <Link href="/wishlist" onClick={() => setMobileOpen(false)} className="py-4 border-b border-line font-display text-2xl">
              Wishlist
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
