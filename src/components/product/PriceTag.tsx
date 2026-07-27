import { formatPrice } from "@/lib/utils";
import clsx from "clsx";

type PriceTagProps = {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * Signature price element: a small perforated "ticket stub" badge, evoking a
 * physical price tag. Two notches punch out of the left edge against the
 * surrounding surface color, with a dashed tear-line beside them.
 */
export default function PriceTag({
  price,
  compareAtPrice,
  size = "md",
  className,
}: PriceTagProps) {
  const onSale = compareAtPrice && compareAtPrice > price;

  return (
    <div
      className={clsx(
        "relative inline-flex items-center bg-surface pl-4 pr-3",
        {
          sm: "h-7",
          md: "h-8",
          lg: "h-10",
        }[size],
        className
      )}
      style={{
        clipPath:
          "polygon(0% 50%, 8px 0%, 100% 0%, 100% 100%, 8px 100%)",
      }}
    >
      <span
        aria-hidden
        className={clsx(
          "absolute left-[3px] rounded-full bg-bg",
          size === "lg" ? "h-1.5 w-1.5" : "h-1 w-1"
        )}
        style={{ top: "50%", transform: "translateY(-50%)" }}
      />
      <span
        className={clsx(
          "font-mono tabular-nums text-ink",
          {
            sm: "text-xs",
            md: "text-sm",
            lg: "text-lg",
          }[size]
        )}
      >
        {formatPrice(price)}
      </span>
      {onSale && (
        <span
          className={clsx(
            "ml-2 font-mono tabular-nums text-ink-faint line-through",
            size === "lg" ? "text-sm" : "text-xs"
          )}
        >
          {formatPrice(compareAtPrice!)}
        </span>
      )}
    </div>
  );
}
