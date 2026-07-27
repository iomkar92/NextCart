import Link from "next/link";
import Image from "next/image";
import { getCategories } from "@/lib/data/queries";

export default async function FeaturedCategories() {
  const categories = await getCategories();

  return (
    <section className="container-page mt-24 md:mt-32">
      <div className="flex items-end justify-between mb-8">
        <h2 className="font-display text-3xl md:text-4xl tracking-tight">Shop by category</h2>
        <Link href="/shop" className="font-mono text-xs uppercase tracking-widest2 border-b border-ink pb-1 hidden sm:inline">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((category, i) => (
          <Link
            key={category.id}
            href={`/shop?category=${category.slug}`}
            className={`relative overflow-hidden bg-surface group ${
              i === 0 ? "col-span-2 aspect-[16/9] md:aspect-[2/1]" : "aspect-square"
            }`}
          >
            {category.image && (
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/0 to-ink/0" />
            <div className="absolute bottom-0 left-0 p-4 md:p-5">
              <p className="font-display text-xl md:text-2xl text-bg">{category.name}</p>
              <p className="text-xs text-bg/80 font-mono mt-1">{category.tagline}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
