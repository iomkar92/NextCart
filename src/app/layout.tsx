import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import HideOnAdmin from "@/components/layout/HideOnAdmin";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { CatalogProvider } from "@/context/CatalogContext";
import { getProducts, getCategories } from "@/lib/data/queries";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "NextCart — Considered goods for everyday use",
  description:
    "NextCart is a modern e-commerce storefront for audio, carry, desk, wearables, home and outdoor goods.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body antialiased`}>
        <CatalogProvider products={products} categories={categories}>
          <CartProvider>
            <WishlistProvider>
              <HideOnAdmin>
                <Header />
              </HideOnAdmin>
              <main>{children}</main>
              <HideOnAdmin>
                <Footer />
                <CartDrawer />
              </HideOnAdmin>
            </WishlistProvider>
          </CartProvider>
        </CatalogProvider>
      </body>
    </html>
  );
}
