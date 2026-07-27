import { Suspense } from "react";
import ShopPageClient from "@/components/shop/ShopPageClient";

export const metadata = {
  title: "Shop — NextCart",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-page py-24" />}>
      <ShopPageClient />
    </Suspense>
  );
}
