import Link from "next/link";
import { Product } from "@/lib/types";
import ProductCard from "@/components/product/ProductCard";

export default function ProductRail({
  title,
  eyebrow,
  products,
  viewAllHref,
}: {
  title: string;
  eyebrow: string;
  products: Product[];
  viewAllHref?: string;
}) {
  return (
    <section className="container-page mt-24 md:mt-32">
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest2 text-signal">{eyebrow}</span>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mt-1">{title}</h2>
        </div>
        {viewAllHref && (
          <Link href={viewAllHref} className="font-mono text-xs uppercase tracking-widest2 border-b border-ink pb-1 hidden sm:inline">
            View all
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
