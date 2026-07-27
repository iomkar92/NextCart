import { Suspense } from "react";
import SearchPageClient from "@/components/shop/SearchPageClient";

export const metadata = {
  title: "Search — NextCart",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container-page py-24" />}>
      <SearchPageClient />
    </Suspense>
  );
}
