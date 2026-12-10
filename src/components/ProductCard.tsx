"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

interface ProductCardProps {
  product: ProductRecord;
  variant?: "editorial" | "compact";
  showBadge?: boolean;
}

export function ProductCard({
  product,
  variant = "compact",
  showBadge = true,
}: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || null;

  return (
    <article
      className={`group relative flex flex-col bg-[#FAF7F2] border border-[#D8BEB3]/60 transition-all duration-500 hover:border-[#C5A46D] hover:shadow-[0_18px_40px_-24px_rgba(41,35,33,0.28)] ${
        variant === "editorial" ? "h-full" : "h-full"
      }`}
    >
      {/* Image Frame */}
      <div
        className={`relative overflow-hidden bg-[#F2EAE0] ${
          variant === "editorial" ? "aspect-[4/4.6]" : "aspect-[4/4.3]"
        }`}
      >
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {primaryImage ? (
            <>
              <img
                src={primaryImage}
                alt={product.name}
                loading="lazy"
                className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                  secondaryImage ? "group-hover:opacity-0" : ""
                }`}
              />
              {secondaryImage && (
                <img
                  src={secondaryImage}
                  alt={`${product.name} — дэлгэрэнгүй зураг`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-[1.04]"
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.2em] text-[#A18D80]">
              {product.brandName}
            </div>
          )}
        </Link>

        {/* Refined Editorial Badges */}
        {showBadge && (
          <div className="pointer-events-none absolute top-3.5 left-3.5 flex flex-col gap-1.5">
            {product.isBestseller && (
              <span className="bg-[#292321]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F6F0E7]">
                Bestseller
              </span>
            )}
            {product.isNewArrival && (
              <span className="bg-[#542B35]/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F6F0E7]">
                New
              </span>
            )}
            {hasDiscount && (
              <span className="bg-[#C5A46D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#292321]">
                Sale
              </span>
            )}
          </div>
        )}

        {/* Top-Right Action Icons */}
        <div className="absolute top-3.5 right-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? "Хүслийн жагсаалтаас хасах" : "Хүслийн жагсаалтад нэмэх"}
            className={`flex h-9 w-9 items-center justify-center border transition-colors duration-300 ${
              wishlisted
                ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                : "border-[#D8BEB3]/80 bg-[#FAF7F2]/90 text-[#292321] hover:border-[#542B35] hover:text-[#542B35]"
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Шуурхай харах"
            className="flex h-9 w-9 items-center justify-center border border-[#D8BEB3]/80 bg-[#FAF7F2]/90 text-[#292321] transition-colors duration-300 hover:border-[#542B35] hover:text-[#542B35]"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop Hover Quick Add */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 hidden sm:block">
          <button
            type="button"
            onClick={() => addToCart(product.id, 1, true)}
            className="flex w-full items-center justify-center gap-2 bg-[#292321]/95 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#542B35]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#C5A46D]" />
            Сагсанд нэмэх
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div
        className={`flex flex-1 flex-col justify-between ${
          variant === "editorial" ? "p-6" : "p-4 sm:p-5"
        }`}
      >
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#A18D80]">
            <span>{product.brandName}</span>
            {product.size && <span>{product.size}</span>}
          </div>

          <Link href={`/products/${product.slug}`} className="group/title block">
            <h3
              className={`font-serif font-medium leading-snug text-[#292321] transition-colors group-hover/title:text-[#542B35] ${
                variant === "editorial" ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
              }`}
            >
              {product.name}
            </h3>
          </Link>

          <p
            className={`mt-2 line-clamp-2 text-xs leading-relaxed text-[#292321]/70 ${
              variant === "editorial" ? "sm:text-[13px]" : ""
            }`}
          >
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#D8BEB3]/50">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-semibold tracking-tight text-[#292321]">
                {formatMnt(effectivePrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-[#A18D80] line-through">
                  {formatMnt(product.price)}
                </span>
              )}
            </div>

            <Link
              href={`/products/${product.slug}`}
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35] transition-colors hover:text-[#C5A46D]"
            >
              Дэлгэрэнгүй →
            </Link>
          </div>

          {/* Mobile direct Add to Bag button */}
          <button
            type="button"
            onClick={() => addToCart(product.id, 1, true)}
            className="mt-3 flex w-full items-center justify-center gap-2 border border-[#292321] bg-[#292321] py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F0E7] transition-colors hover:bg-[#542B35] hover:border-[#542B35] sm:hidden"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#C5A46D]" />
            Сагсанд нэмэх
          </button>
        </div>
      </div>
    </article>
  );
}
