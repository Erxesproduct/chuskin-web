"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();
  if (!quickViewProduct) return null;
  return (
    <QuickViewDialog
      key={quickViewProduct.id}
      product={quickViewProduct}
      onClose={() => setQuickViewProduct(null)}
    />
  );
}

function QuickViewDialog({
  product,
  onClose,
}: {
  product: NonNullable<ReturnType<typeof useStore>["quickViewProduct"]>;
  onClose: () => void;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const price = getEffectivePrice(product);
  const wishlisted = isWishlisted(product.id);
  const mainImg = product.images[activeImage] || product.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#292321]/70 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#F6F0E7] border-t sm:border border-[#C5A46D]/50 shadow-2xl md:grid-cols-2 pb-[env(safe-area-inset-bottom)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Хаах"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center border border-[#D8BEB3] bg-[#F6F0E7]/90 text-[#292321] transition-colors hover:border-[#542B35] hover:text-[#542B35]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Column */}
        <div className="bg-[#EFE7DC] p-6 flex flex-col justify-between">
          <div className="aspect-square overflow-hidden bg-[#FAF7F2]">
            {mainImg && (
              <img
                src={mainImg}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 shrink-0 overflow-hidden border transition-all ${
                    i === activeImage ? "border-[#542B35]" : "border-[#D8BEB3]/60 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A18D80]">
              {product.brandName} {product.size ? `• ${product.size}` : ""}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#292321]">
              {product.name}
            </h2>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-xl font-semibold text-[#542B35]">
                {formatMnt(price)}
              </span>
              {product.salePrice !== null && product.salePrice < product.price && (
                <span className="text-sm text-[#A18D80] line-through">
                  {formatMnt(product.price)}
                </span>
              )}
            </div>

            <div className="my-5 h-px w-full bg-[#D8BEB3]/60" />

            <p className="text-sm leading-relaxed text-[#292321]/80">
              {product.shortDescription}
            </p>

            {product.keyIngredients.length > 0 && (
              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#542B35]">
                  Онцлох найрлага
                </p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#292321]/75">
                  {product.keyIngredients.slice(0, 3).map((ing) => (
                    <li key={ing} className="line-clamp-2">
                      • {ing}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#D8BEB3] bg-[#FAF7F2]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Тоо багасгах"
                  className="px-3 py-3 text-[#292321] hover:text-[#542B35]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Тоо нэмэх"
                  className="px-3 py-3 text-[#292321] hover:text-[#542B35]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, qty, true);
                  onClose();
                }}
                className="flex flex-1 items-center justify-center gap-2 bg-[#542B35] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
              >
                <ShoppingBag className="h-4 w-4 text-[#C5A46D]" />
                Сагсанд нэмэх
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Хүслийн жагсаалт"
                className={`flex h-12 w-12 items-center justify-center border transition-colors ${
                  wishlisted
                    ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                    : "border-[#D8BEB3] bg-[#FAF7F2] text-[#292321] hover:border-[#542B35]"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            <Link
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="block w-full border border-[#292321]/30 py-3 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#292321] transition-colors hover:border-[#542B35] hover:text-[#542B35]"
            >
              Бүрэн мэдээлэл ба найрлага үзэх
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
