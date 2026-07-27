# NextCart

A modern, production-ready e-commerce storefront built with Next.js (App Router, TypeScript) and Tailwind CSS.

This is the **front end only** — all product, category, and order data currently comes from static mock data in `src/lib/data/`. It's structured so a CMS/backend can be dropped in later by replacing those data functions with real API calls (the shapes are already defined in `src/lib/types.ts`).

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- lucide-react (icons)
- Client-side cart & wishlist state (React Context + localStorage)

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, categories, bestsellers, new arrivals, newsletter |
| `/shop` | Product listing with category filter, price filter, sort, mobile filter drawer. Supports `?category=slug` |
| `/product/[slug]` | Product detail — gallery, variants, quantity, add to cart, reviews, related products |
| `/cart` | Full cart page |
| `/checkout` | Shipping + payment form (demo only — no real payment is processed) |
| `/login`, `/register` | Auth UI (not yet wired to a backend) |
| `/account` | Order history, profile, addresses (mock data) |
| `/wishlist` | Saved products |
| `/search` | Live product search |

## Project structure

```
src/
  app/                # routes (App Router)
  components/
    layout/            # Header, Footer
    home/               # Hero, FeaturedCategories, ProductRail, Newsletter
    shop/               # ShopFilters, ShopPageClient, SearchPageClient
    product/            # ProductCard, ProductGallery, PurchasePanel, PriceTag, ...
    cart/               # CartDrawer
    ui/                 # Button, Input, Badge
  context/              # CartContext, WishlistContext
  lib/
    data/                # mock products, categories, orders — replace with CMS later
    types.ts
    utils.ts
```

## Design notes

- Palette: warm white background, near-black ink for text, a tangerine-red "signal" accent for CTAs and sale pricing, deep teal for secondary/success states.
- Type: Space Grotesk (display), Inter (body), IBM Plex Mono (prices, SKUs, labels).
- Signature element: prices are shown in a small "ticket stub" badge (`PriceTag` component) with a punched notch and mono type, used consistently across product cards, PDP, cart, and checkout.

## Next steps (not in this pass)

- Wire up a CMS/backend for products, categories, and orders
- Real authentication for login/register/account
- Real payment processing at checkout
- Persist cart/wishlist server-side for logged-in users
