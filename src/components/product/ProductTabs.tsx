"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import ReviewStars from "@/components/product/ReviewStars";
import clsx from "clsx";

export default function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<"description" | "reviews">("description");

  return (
    <div className="mt-16">
      <div className="flex gap-8 border-b border-line">
        {(["description", "reviews"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              "pb-4 font-mono text-xs uppercase tracking-widest2 transition-colors border-b-2 -mb-px",
              tab === t ? "border-ink text-ink" : "border-transparent text-ink-faint"
            )}
          >
            {t === "description" ? "Description" : `Reviews (${product.reviewCount})`}
          </button>
        ))}
      </div>

      <div className="py-8 max-w-2xl">
        {tab === "description" ? (
          <p className="text-sm text-ink-soft leading-relaxed">{product.description}</p>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <ReviewStars rating={product.rating} size={18} />
              <span className="text-sm text-ink-soft">
                {product.rating.toFixed(1)} out of 5 · {product.reviewCount} reviews
              </span>
            </div>
            <ul className="flex flex-col gap-6">
              {product.reviews.map((review) => (
                <li key={review.id} className="border-t border-line pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{review.author}</span>
                    <span className="text-xs text-ink-faint font-mono">{review.date}</span>
                  </div>
                  <ReviewStars rating={review.rating} />
                  <p className="text-sm text-ink-soft mt-3 leading-relaxed">{review.comment}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
