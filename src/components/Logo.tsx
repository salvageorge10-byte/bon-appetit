import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import { RESTAURANT_DATA } from "@/config/restaurantData";

export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5",
        className,
      )}
      aria-label={`${RESTAURANT_DATA.name} — inicio`}
    >
      <UtensilsCrossed
        className={cn(
          "size-5 shrink-0 text-gold transition-transform duration-300 group-hover:rotate-[-8deg]",
        )}
        strokeWidth={1.5}
      />
      <span
        className={cn(
          "font-display text-xl tracking-wide leading-none",
          tone === "light" ? "text-ink" : "text-cream",
        )}
      >
        Bon <em className="text-gold not-italic font-medium">Appétit</em>
      </span>
    </Link>
  );
}
