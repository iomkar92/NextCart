"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import clsx from "clsx";

export default function WishlistButton({
  productId,
  className,
}: {
  productId: string;
  className?: string;
}) {
  const { has, toggle } = useWishlist();
  const active = has(productId);

  return (
    <button
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
      }}
      className={clsx(
        "p-2 bg-bg/90 hover:bg-bg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink",
        className
      )}
    >
      <Heart size={16} className={active ? "fill-signal text-signal" : "text-ink"} />
    </button>
  );
}
