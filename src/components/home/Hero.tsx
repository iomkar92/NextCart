import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import PriceTag from "@/components/product/PriceTag";
import { getFeaturedProducts, getProducts } from "@/lib/data/queries";

export default async function Hero() {
  const [featuredList, all] = await Promise.all([
    getFeaturedProducts(),
    getProducts(),
  ]);
  const featured = featuredList[0] ?? all[0];

  return (
    <section className="container-page pt-8 md:pt-12">
      <div className="grid md:grid-cols-2 gap-10 md:gap-6 items-stretch">
        <div className="flex flex-col justify-center order-2 md:order-1">
          <span className="font-mono text-xs uppercase tracking-widest2 text-signal mb-5">
            Autumn 2026 · Drop 03
          </span>
          <h1 className="font-display text-[13vw] leading-[0.95] md:text-6xl lg:text-7xl tracking-tight">
            Things worth
            <br />
            keeping.
          </h1>
          <p className="mt-6 text-base text-ink-soft max-w-md">
            NextCart curates everyday objects — audio, carry, desk, home and
            outdoor — built by people who care more about the tenth year of use
            than the first.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <Link href="/shop">
              <Button size="lg">Shop the drop</Button>
            </Link>
            <Link
              href="/shop?category=audio"
              className="font-mono text-xs uppercase tracking-widest2 border-b border-ink pb-1"
            >
              Explore audio
            </Link>
          </div>
        </div>

        <div className="relative order-1 md:order-2 aspect-[4/5] md:aspect-auto bg-surface overflow-hidden">
          {featured && (
            <>
              {featured.images[0] && (
                <Image
                  src={featured.images[0]}
                  alt={featured.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              <Link
                href={`/product/${featured.slug}`}
                className="absolute bottom-4 left-4 right-4 md:right-auto flex items-center justify-between md:justify-start gap-4 bg-bg/95 backdrop-blur px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium">{featured.name}</p>
                  <p className="text-xs text-ink-faint font-mono">{featured.sku}</p>
                </div>
                <PriceTag price={featured.price} compareAtPrice={featured.compareAtPrice} />
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
