import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";
import PriceTag from "@/components/product/PriceTag";
import WishlistButton from "@/components/product/WishlistButton";
import Badge from "@/components/ui/Badge";

export default function ProductCard({ product }: { product: Product }) {
  const onSale = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <Link href={`/product/${product.slug}`} className="group flex flex-col">
      <div className="relative aspect-[4/5] bg-surface overflow-hidden">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && <Badge tone="accent2">New</Badge>}
          {onSale && <Badge tone="signal">Sale</Badge>}
        </div>
        <WishlistButton productId={product.id} className="absolute top-3 right-3" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium leading-snug group-hover:text-signal transition-colors">
            {product.name}
          </p>
          <p className="text-xs text-ink-faint font-mono mt-1">{product.sku}</p>
        </div>
        <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
      </div>
    </Link>
  );
}
