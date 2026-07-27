import Hero from "@/components/home/Hero";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import ProductRail from "@/components/home/ProductRail";
import Newsletter from "@/components/home/Newsletter";
import { getFeaturedProducts, getNewProducts } from "@/lib/data/queries";

export default async function HomePage() {
  const [featured, newArrivals] = await Promise.all([
    getFeaturedProducts(),
    getNewProducts(),
  ]);

  return (
    <>
      <Hero />
      <FeaturedCategories />
      <ProductRail
        eyebrow="Most loved"
        title="Bestsellers"
        products={featured}
        viewAllHref="/shop"
      />
      <ProductRail
        eyebrow="Just landed"
        title="New arrivals"
        products={newArrivals}
        viewAllHref="/shop"
      />
      <Newsletter />
    </>
  );
}
