import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { products, getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { getCategoryBySlug } from "@/lib/data/categories";
import ProductGallery from "@/components/product/ProductGallery";
import PurchasePanel from "@/components/product/PurchasePanel";
import ProductTabs from "@/components/product/ProductTabs";
import ReviewStars from "@/components/product/ReviewStars";
import PriceTag from "@/components/product/PriceTag";
import ProductGrid from "@/components/product/ProductGrid";
import Badge from "@/components/ui/Badge";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} — NextCart`,
    description: product.shortDescription,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product);

  return (
    <div className="container-page py-8 md:py-14">
      <nav className="flex items-center gap-1.5 text-xs text-ink-faint mb-8 font-mono">
        <Link href="/" className="hover:text-ink">Home</Link>
        <ChevronRight size={12} />
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        {category && (
          <>
            <ChevronRight size={12} />
            <Link href={`/shop?category=${category.slug}`} className="hover:text-ink">
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight size={12} />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 md:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <div className="flex items-center gap-2 mb-3">
            {product.isNew && <Badge tone="accent2">New</Badge>}
            {product.tags.includes("bestseller") && <Badge tone="signal">Bestseller</Badge>}
          </div>
          <h1 className="font-display text-3xl md:text-4xl tracking-tight">{product.name}</h1>
          <p className="text-ink-faint font-mono text-xs mt-2">{product.sku}</p>

          <div className="flex items-center gap-3 mt-4">
            <ReviewStars rating={product.rating} />
            <span className="text-xs text-ink-soft">{product.reviewCount} reviews</span>
          </div>

          <div className="mt-6">
            <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
          </div>

          <p className="mt-6 text-sm text-ink-soft leading-relaxed max-w-md">
            {product.shortDescription}
          </p>

          <div className="mt-8">
            <PurchasePanel product={product} />
          </div>
        </div>
      </div>

      <ProductTabs product={product} />

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="font-display text-2xl md:text-3xl tracking-tight mb-8">
            You might also like
          </h2>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
}
